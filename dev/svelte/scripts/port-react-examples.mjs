import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"

const require = createRequire(import.meta.url)
const ts = require("typescript")

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..")
const reactDir = path.join(root, "dev/react/src/examples")
const svelteDir = path.join(root, "dev/svelte/src/examples")
const only = process.argv.slice(2).filter((arg) => arg !== "--only")
const onlySet = new Set(
    process.argv.includes("--only")
        ? process.argv.slice(process.argv.indexOf("--only") + 1)
        : only.length && !process.argv.includes("--all")
        ? only
        : []
)

const printer = ts.createPrinter({
    newLine: ts.NewLineKind.LineFeed,
    removeComments: false,
})

const DOM_EVENTS = {
    onClick: "onclick",
    onDoubleClick: "ondblclick",
    onMouseDown: "onmousedown",
    onMouseUp: "onmouseup",
    onMouseMove: "onmousemove",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseOver: "onmouseover",
    onMouseOut: "onmouseout",
    onPointerDown: "onpointerdown",
    onPointerMove: "onpointermove",
    onPointerUp: "onpointerup",
    onPointerCancel: "onpointercancel",
    onPointerEnter: "onpointerenter",
    onPointerLeave: "onpointerleave",
    onScroll: "onscroll",
    onWheel: "onwheel",
    onChange: "onchange",
    onInput: "oninput",
    onSubmit: "onsubmit",
    onFocus: "onfocus",
    onBlur: "onblur",
    onKeyDown: "onkeydown",
    onKeyUp: "onkeyup",
    onKeyPress: "onkeypress",
    onContextMenu: "oncontextmenu",
    onTouchStart: "ontouchstart",
    onTouchEnd: "ontouchend",
    onTouchMove: "ontouchmove",
    onLoad: "onload",
    onError: "onerror",
    onAnimationEnd: "onanimationend",
    onTransitionEnd: "ontransitionend",
}

const ATTR_MAP = {
    className: "class",
    htmlFor: "for",
    tabIndex: "tabindex",
    autoFocus: "autofocus",
    spellCheck: "spellcheck",
    onRest: "onExitComplete",
    srcSet: "srcset",
    autoComplete: "autocomplete",
    maxLength: "maxlength",
    minLength: "minlength",
    readOnly: "readonly",
    contentEditable: "contenteditable",
    crossOrigin: "crossorigin",
    colSpan: "colspan",
    rowSpan: "rowspan",
    inputMode: "inputmode",
    autoPlay: "autoplay",
    playsInline: "playsinline",
    dateTime: "datetime",
    hrefLang: "hreflang",
    formAction: "formaction",
    encType: "enctype",
    acceptCharset: "acceptcharset",
}

const VOID_TAGS = new Set([
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
])

let emitCtx = {
    helperNames: [],
    helperParams: {},
    childrenIsSnippet: false,
    propNames: [],
    reactiveNames: [],
}

function pascal(name) {
    return name ? name[0].toUpperCase() + name.slice(1) : name
}

function containsJsx(node) {
    let found = false
    const visit = (current) => {
        if (found || !current) return
        if (isJsx(current)) {
            found = true
            return
        }
        ts.forEachChild(current, visit)
    }
    visit(node)
    return found
}

const HOOK_NAMES = new Set([
    "useState",
    "useRef",
    "useEffect",
    "useLayoutEffect",
    "useMemo",
    "useCallback",
    "usePresence",
    "useIsPresent",
    "useMotionValue",
    "useSpring",
    "useTransform",
    "useScroll",
    "useElementScroll",
    "useViewportScroll",
    "useVelocity",
    "useAnimation",
    "useAnimate",
    "useCycle",
    "useDragControls",
    "useReducedMotion",
    "useInstantTransition",
    "useDeprecatedAnimatedState",
    "useMotionValueEvent",
    "useMotionTemplate",
    "useTime",
    "useFollowValue",
    "useAnimationFrame",
    "useInView",
    "useGSAP",
    "useWillChange",
])

function parse(filePath, source) {
    return ts.createSourceFile(
        filePath,
        source,
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.TSX
    )
}

function print(sf, node, hint = ts.EmitHint.Unspecified) {
    return printer.printNode(hint, node, sf)
}

function printExpr(sf, node) {
    return sanitizeTypes(print(sf, node, ts.EmitHint.Expression))
}

function sanitizeTypes(text) {
    return text
        .replace(/\bReact\.PropsWithChildren(?:<[^>]*>)?/g, "{ children?: any }")
        .replace(/\bReact\.CSSProperties\b/g, "Record<string, any>")
        .replace(/\bCSSProperties\b/g, "Record<string, any>")
        .replace(/\bReact\.(useState|useRef|useEffect|useLayoutEffect|useMemo|useCallback|Fragment)\b/g, "$1")
        .replace(/\bas Record<string, any>/g, "")
        .replace(/\b(?:motion|m)\.create\(\s*Fragment\s*\)/g, 'motion.create("div")')
}

function unwrap(node) {
    while (
        node &&
        (ts.isParenthesizedExpression(node) ||
            ts.isAsExpression(node) ||
            ts.isTypeAssertionExpression?.(node) ||
            ts.isSatisfiesExpression?.(node) ||
            ts.isNonNullExpression(node))
    ) {
        node = node.expression
    }
    return node
}

function isJsx(node) {
    node = unwrap(node)
    return (
        !!node &&
        (ts.isJsxElement(node) ||
            ts.isJsxSelfClosingElement(node) ||
            ts.isJsxFragment(node))
    )
}

function isNullish(node) {
    node = unwrap(node)
    return (
        !node ||
        node.kind === ts.SyntaxKind.NullKeyword ||
        node.kind === ts.SyntaxKind.UndefinedKeyword ||
        (ts.isIdentifier(node) && node.text === "undefined") ||
        (ts.isVoidExpression(node) &&
            node.expression.kind === ts.SyntaxKind.NumericLiteral &&
            node.expression.text === "0")
    )
}

function callName(node) {
    if (!ts.isCallExpression(node)) return ""
    const expr = node.expression
    if (ts.isIdentifier(expr)) return expr.text
    if (ts.isPropertyAccessExpression(expr) && ts.isIdentifier(expr.name)) {
        return expr.name.text
    }
    return ""
}

function unwrapComponentInit(node) {
    let current = unwrap(node)
    while (ts.isCallExpression(current) && (callName(current) === "memo" || callName(current) === "forwardRef")) {
        current = unwrap(current.arguments[0])
    }
    return current
}

function isFunctionLike(node) {
    return (
        node &&
        (ts.isFunctionDeclaration(node) ||
            ts.isFunctionExpression(node) ||
            ts.isArrowFunction(node))
    )
}

function functionHasJsx(fn) {
    if (!isFunctionLike(fn)) return false
    let found = false
    const visit = (node) => {
        if (found) return
        if (node !== fn && isFunctionLike(node)) return
        if (isJsx(node)) {
            found = true
            return
        }
        ts.forEachChild(node, visit)
    }
    visit(fn)
    return found
}

function functionUsesHooks(fn) {
    let found = false
    const visit = (node) => {
        if (found) return
        if (node !== fn && isFunctionLike(node) && functionHasJsx(node)) return
        if (ts.isCallExpression(node) && HOOK_NAMES.has(callName(node))) {
            found = true
            return
        }
        ts.forEachChild(node, visit)
    }
    visit(fn)
    return found
}

function getFn(node) {
    if (ts.isFunctionDeclaration(node)) return node
    if (ts.isVariableStatement(node)) {
        const decl = node.declarationList.declarations[0]
        if (!decl?.initializer) return null
        const init = unwrapComponentInit(decl.initializer)
        if (isFunctionLike(init)) return init
    }
    return null
}

function componentName(node) {
    if (ts.isFunctionDeclaration(node) && node.name) return node.name.text
    if (ts.isClassDeclaration(node) && node.name) return node.name.text
    if (ts.isVariableStatement(node)) {
        const decl = node.declarationList.declarations[0]
        if (decl && ts.isIdentifier(decl.name)) return decl.name.text
    }
    return null
}

function getRenderMethod(cls) {
    return cls.members.find(
        (member) =>
            ts.isMethodDeclaration(member) &&
            ts.isIdentifier(member.name) &&
            member.name.text === "render" &&
            member.body
    )
}

function thisPropsNames(node) {
    const names = new Set()
    const visit = (current) => {
        if (
            ts.isPropertyAccessExpression(current) &&
            ts.isPropertyAccessExpression(current.expression) &&
            current.expression.name.text === "props" &&
            current.expression.expression.kind === ts.SyntaxKind.ThisKeyword
        ) {
            names.add(current.name.text)
        }
        ts.forEachChild(current, visit)
    }
    visit(node)
    return [...names]
}

function classToFn(cls) {
    const render = getRenderMethod(cls)
    if (!render?.body) return null
    let binding = null
    const statements = []
    for (const stmt of render.body.statements) {
        if (ts.isVariableStatement(stmt)) {
            const decl = stmt.declarationList.declarations[0]
            const init = decl?.initializer
            if (
                init &&
                ts.isPropertyAccessExpression(init) &&
                init.name.text === "props" &&
                init.expression.kind === ts.SyntaxKind.ThisKeyword &&
                ts.isObjectBindingPattern(decl.name)
            ) {
                binding = decl.name
                continue
            }
        }
        statements.push(stmt)
    }
    if (!binding) {
        const names = thisPropsNames(render)
        binding = ts.factory.createObjectBindingPattern(
            names.map((name) =>
                ts.factory.createBindingElement(undefined, undefined, name)
            )
        )
    }
    return ts.factory.createFunctionDeclaration(
        undefined,
        undefined,
        cls.name,
        undefined,
        [ts.factory.createParameterDeclaration(undefined, undefined, binding)],
        undefined,
        ts.factory.createBlock(statements, true)
    )
}

function collectComponents(sf) {
    const components = []
    const shared = []
    const typeStmts = []
    const imports = []
    for (const stmt of sf.statements) {
        if (ts.isImportDeclaration(stmt)) {
            imports.push(stmt)
            continue
        }
        if (
            ts.isTypeAliasDeclaration(stmt) ||
            ts.isInterfaceDeclaration(stmt) ||
            ts.isEnumDeclaration(stmt)
        ) {
            typeStmts.push(stmt)
            continue
        }
        if (ts.isClassDeclaration(stmt) && stmt.name && getRenderMethod(stmt)) {
            const fn = classToFn(stmt)
            if (fn) {
                components.push({ name: stmt.name.text, node: stmt, fn })
                continue
            }
        }
        const fn = getFn(stmt)
        const name = componentName(stmt)
        if (fn && name && (name === "App" || functionHasJsx(fn))) {
            components.push({ name, node: stmt, fn })
        } else {
            shared.push(stmt)
        }
    }
    return { components, shared, typeStmts, imports }
}

const TYPE_IMPORTS = new Set(["Box", "Transition"])
const PORT_HELPERS = ["wrap", "distance2D"]

function rewriteImport(sf, stmt) {
    const spec = stmt.moduleSpecifier
    if (!ts.isStringLiteral(spec)) return print(sf, stmt)
    let from = spec.text
    if (from === "react" || from === "react-dom" || from === "@gsap/react") {
        return ""
    }
    if (from === "framer-motion") from = "motion-s"
    if (from === "./inc/dynamic-features") {
        from = "./_port/LazyMotion-async/dynamic-features"
    }
    const named = []
    const typeNamed = []
    let defaultImport = ""
    let namespace = ""
    if (stmt.importClause?.name) defaultImport = stmt.importClause.name.text
    const bindings = stmt.importClause?.namedBindings
    if (bindings && ts.isNamespaceImport(bindings)) {
        namespace = bindings.name.text
    }
    if (bindings && ts.isNamedImports(bindings)) {
        for (const el of bindings.elements) {
            const orig = el.propertyName?.text || el.name.text
            const local = el.name.text
            if (
                orig === "memo" ||
                orig === "forwardRef" ||
                orig === "Fragment" ||
                orig === "useState" ||
                orig === "useRef" ||
                orig === "useEffect" ||
                orig === "useLayoutEffect" ||
                orig === "useMemo" ||
                orig === "useCallback" ||
                orig === "useGSAP" ||
                orig === "CSSProperties" ||
                orig === "distance2D" ||
                orig === "wrap"
            ) {
                continue
            }
            const alias = orig === local ? orig : `${orig} as ${local}`
            if (TYPE_IMPORTS.has(orig) || el.isTypeOnly || stmt.importClause?.isTypeOnly) {
                typeNamed.push(alias)
                continue
            }
            named.push(alias)
        }
    }
    const lines = []
    if (defaultImport || namespace || named.length) {
        const parts = []
        if (defaultImport) parts.push(defaultImport)
        if (namespace) parts.push(`* as ${namespace}`)
        if (named.length) parts.push(`{ ${named.join(", ")} }`)
        lines.push(`import ${parts.join(", ")} from "${from}"`)
    }
    if (typeNamed.length) {
        lines.push(`import type { ${typeNamed.join(", ")} } from "${from}"`)
    }
    return lines.join("\n")
}

function convertHooks(sf, stmt) {
    if (ts.isVariableStatement(stmt)) {
        const pieces = []
        for (const decl of stmt.declarationList.declarations) {
            const init = decl.initializer ? unwrap(decl.initializer) : null
            if (init && ts.isCallExpression(init) && callName(init) === "useState") {
                if (!ts.isArrayBindingPattern(decl.name)) {
                    pieces.push(print(sf, stmt))
                    continue
                }
                const first = decl.name.elements[0]
                const second = decl.name.elements[1]
                const arg = init.arguments[0] ? printExpr(sf, init.arguments[0]) : "undefined"
                const firstName = first.name || first
                if (ts.isObjectBindingPattern(firstName)) {
                    const state = `_state`
                    const setter = second
                        ? print(sf, second.name || second)
                        : `_setState`
                    const deriveds = firstName.elements
                        .filter((el) => ts.isIdentifier(el.name || el))
                        .map((el) => {
                            const n = (el.name || el).text
                            return `const ${n} = $derived(${state}.${n})`
                        })
                    pieces.push(
                        `let ${state} = $state(${arg})\nfunction ${setter}(v) {\n    ${state} = typeof v === "function" ? v(${state}) : v\n}\n${deriveds.join("\n")}`
                    )
                    emitCtx.reactiveNames.push(...deriveds.map((d) => d.split(" ")[1]))
                    continue
                }
                const state = print(sf, firstName)
                const setter = second
                    ? print(sf, second.name || second)
                    : `_set${state}`
                pieces.push(
                    `let ${state} = $state(${arg})\nfunction ${setter}(v) {\n    ${state} = typeof v === "function" ? v(${state}) : v\n}`
                )
                emitCtx.reactiveNames.push(state)
                continue
            }
            if (init && ts.isCallExpression(init) && callName(init) === "useRef") {
                const name = ts.isIdentifier(decl.name) ? decl.name.text : print(sf, decl.name)
                const arg = init.arguments[0] ? printExpr(sf, init.arguments[0]) : "null"
                pieces.push(`const ${name} = { current: ${arg} }`)
                continue
            }
            if (init && ts.isCallExpression(init) && callName(init) === "useMemo") {
                const name = print(sf, decl.name)
                const fn = init.arguments[0]
                pieces.push(`const ${name} = $derived.by(${printExpr(sf, fn)})`)
                continue
            }
            if (init && ts.isCallExpression(init) && callName(init) === "useCallback") {
                const name = print(sf, decl.name)
                pieces.push(`const ${name} = ${printExpr(sf, init.arguments[0])}`)
                continue
            }
            if (init && ts.isCallExpression(init) && HOOK_NAMES.has(callName(init))) {
                pieces.push(sanitizeTypes(print(sf, ts.factory.updateVariableStatement(stmt, stmt.modifiers, ts.factory.createVariableDeclarationList([decl], stmt.declarationList.flags)))))
                if (ts.isArrayBindingPattern(decl.name) && ts.isIdentifier(decl.name.elements[0]?.name || decl.name.elements[0])) {
                    emitCtx.reactiveNames.push((decl.name.elements[0].name || decl.name.elements[0]).text)
                } else if (ts.isIdentifier(decl.name)) {
                    emitCtx.reactiveNames.push(decl.name.text)
                }
                continue
            }
            let printed = sanitizeTypes(print(sf, ts.factory.updateVariableStatement(stmt, stmt.modifiers, ts.factory.createVariableDeclarationList([decl], stmt.declarationList.flags))))
            const reactive = [...emitCtx.propNames, ...emitCtx.reactiveNames]
            const skipDerived =
                !init ||
                ts.isArrowFunction(init) ||
                ts.isFunctionExpression(init) ||
                (ts.isCallExpression(init) && HOOK_NAMES.has(callName(init)))
            if (
                !skipDerived &&
                reactive.length &&
                ts.isIdentifier(decl.name) &&
                reactive.some((n) => new RegExp(`\\b${n}\\b`).test(printExpr(sf, init)))
            ) {
                printed = `const ${decl.name.text} = $derived(${printExpr(sf, init)})`
                emitCtx.reactiveNames.push(decl.name.text)
            }
            pieces.push(printed)
        }
        return pieces.join("\n")
    }
    if (ts.isExpressionStatement(stmt) && ts.isCallExpression(stmt.expression)) {
        const name = callName(stmt.expression)
        if (name === "useEffect" || name === "useLayoutEffect" || name === "useGSAP") {
            const rune = name === "useLayoutEffect" ? "$effect.pre" : "$effect"
            const fn = stmt.expression.arguments[0]
            const deps = stmt.expression.arguments[1]
            const emptyDeps =
                deps && ts.isArrayLiteralExpression(deps) && deps.elements.length === 0
            if (emptyDeps) {
                const flag = `_once${effectOnceId++}`
                return `let ${flag} = false\n${rune}(() => {\n    if (${flag}) return\n    ${flag} = true\n    (${printExpr(sf, fn)})()\n})`
            }
            return `${rune}(${printExpr(sf, fn)})`
        }
    }
    return sanitizeTypes(print(sf, stmt)).replaceAll(
        "./inc/dynamic-features",
        "./_port/LazyMotion-async/dynamic-features"
    )
}

function propsLine(sf, fn) {
    if (!fn.parameters?.length) return ""
    const first = fn.parameters[0]
    const second = fn.parameters[1]
    if (ts.isIdentifier(first.name)) {
        return `let { ${first.name.text} } = $props()`
    }
    let binding = print(sf, first.name)
    binding = binding.replace(/:\s*React\.[A-Za-z0-9_<>,\s]+/g, "")
    binding = binding.replace(/:\s*\{[^}]*children[^}]*\}/g, "")
    if (second && ts.isIdentifier(second.name) && second.name.text === "ref") {
        if (binding.startsWith("{") && binding.endsWith("}")) {
            binding = binding.slice(0, -1).trim()
            if (binding !== "{") binding += ", "
            binding += "ref }"
        } else {
            binding = `{ ...${binding}, ref }`
        }
    }
    return `let ${binding} = $props()`
}

function propNamesFromFn(fn) {
    if (!fn.parameters?.length) return []
    const first = fn.parameters[0]
    if (ts.isIdentifier(first.name)) return [first.name.text]
    if (ts.isObjectBindingPattern(first.name)) {
        return first.name.elements
            .map((el) => (ts.isIdentifier(el.name || el) ? (el.name || el).text : null))
            .filter(Boolean)
    }
    return []
}

function isJsxMap(node) {
    node = unwrap(node)
    return (
        ts.isCallExpression(node) &&
        ts.isPropertyAccessExpression(node.expression) &&
        node.expression.name.text === "map" &&
        containsJsx(node)
    )
}

function convertForPushEach(sf, declName, forStmt, indent = 0) {
    const pad = "    ".repeat(indent)
    if (!ts.isForStatement(forStmt) || !forStmt.condition) return null
    const limit = ts.isBinaryExpression(forStmt.condition)
        ? printExpr(sf, forStmt.condition.right)
        : null
    if (!limit) return null
    let pushed = null
    const body = forStmt.statement
    const stmts = ts.isBlock(body) ? body.statements : [body]
    for (const stmt of stmts) {
        if (
            ts.isExpressionStatement(stmt) &&
            ts.isCallExpression(stmt.expression) &&
            ts.isPropertyAccessExpression(stmt.expression.expression) &&
            stmt.expression.expression.name.text === "push"
        ) {
            pushed = stmt.expression.arguments[0]
        }
    }
    if (!pushed || !isJsx(pushed)) return null
    const inner = jsxToSvelte(sf, unwrap(pushed), indent + 1, { inMap: true, eachKey: null })
    return `${pad}{#each Array.from({ length: ${limit} }) as _, i}\n${inner}\n${pad}{/each}`
}

function hoistHead(template) {
    const heads = []
    const rest = template.replace(/<svelte:head>[\s\S]*?<\/svelte:head>\s*/g, (match) => {
        heads.push(match.trim())
        return ""
    })
    return (heads.length ? heads.join("\n") + "\n" : "") + rest
}

let effectOnceId = 0

function convertFnBody(sf, fn) {
    const body = fn.body
    if (!body) return { script: "", template: "<!-- empty -->" }
    if (!ts.isBlock(body)) {
        const expr = unwrap(body)
        return {
            script: "",
            template: isJsx(expr) ? jsxToSvelte(sf, expr, 0, { inMap: false }) : `{${printExpr(sf, expr)}}`,
        }
    }

    const scriptStmts = []
    const jsxReturns = []
    const jsxMaps = []
    const jsxEach = []
    const stmts = [...body.statements]
    for (let i = 0; i < stmts.length; i++) {
        const stmt = stmts[i]
        if (ts.isReturnStatement(stmt)) {
            jsxReturns.push(stmt)
            continue
        }
        if (
            ts.isIfStatement(stmt) &&
            ts.isBlock(stmt.thenStatement) &&
            stmt.thenStatement.statements.some(ts.isReturnStatement)
        ) {
            jsxReturns.push(stmt)
            continue
        }
        if (ts.isVariableStatement(stmt)) {
            const decl = stmt.declarationList.declarations[0]
            const init = decl?.initializer ? unwrap(decl.initializer) : null
            if (decl && ts.isIdentifier(decl.name) && init && isJsxMap(init)) {
                jsxMaps.push({ name: decl.name.text, call: init })
                continue
            }
            if (
                decl &&
                ts.isIdentifier(decl.name) &&
                init &&
                ts.isArrayLiteralExpression(init) &&
                init.elements.length === 0
            ) {
                const next = stmts[i + 1]
                if (next && ts.isForStatement(next)) {
                    const each = convertForPushEach(sf, decl.name.text, next, 0)
                    if (each) {
                        jsxEach.push({ name: decl.name.text, each })
                        i++
                        continue
                    }
                }
            }
        }
        if (containsJsx(stmt)) continue
        scriptStmts.push(convertHooks(sf, stmt))
    }

    let template = ""
    if (jsxReturns.length === 1 && ts.isReturnStatement(jsxReturns[0])) {
        const expr = unwrap(jsxReturns[0].expression)
        template = !expr || isNullish(expr)
            ? ""
            : isJsx(expr)
            ? jsxToSvelte(sf, expr, 0, { inMap: false })
            : `{${printExpr(sf, expr)}}`
    } else if (jsxReturns.length === 2 && ts.isIfStatement(jsxReturns[0])) {
        const cond = printExpr(sf, jsxReturns[0].expression)
        const thenRet = findReturn(jsxReturns[0].thenStatement)
        const elsePart = jsxReturns[1]
        const thenJsx = thenRet?.expression
        const elseJsx = ts.isReturnStatement(elsePart) ? elsePart.expression : null
        template = `{#if ${cond}}\n${renderMaybeJsx(sf, thenJsx)}\n{:else}\n${renderMaybeJsx(sf, elseJsx)}\n{/if}`
    } else if (jsxReturns.length === 1 && ts.isIfStatement(jsxReturns[0])) {
        scriptStmts.push(convertHooks(sf, jsxReturns[0]))
        template = ""
    } else {
        for (const stmt of jsxReturns.slice(0, -1)) {
            scriptStmts.push(convertHooks(sf, stmt))
        }
        const last = jsxReturns[jsxReturns.length - 1]
        if (last && ts.isReturnStatement(last)) {
            template = renderMaybeJsx(sf, last.expression)
        }
    }

    for (const mapped of jsxMaps) {
        template = template.replaceAll(`{${mapped.name}}`, `\n${convertMap(sf, mapped.call, 0)}\n`)
    }
    for (const item of jsxEach) {
        template = template.replaceAll(`{${item.name}}`, `\n${item.each}\n`)
        template = template.replaceAll(`{@render ${item.name}?.()}`, `\n${item.each}\n`)
    }

    return { script: scriptStmts.filter(Boolean).join("\n"), template: hoistHead(template) }
}

function findReturn(stmt) {
    if (ts.isReturnStatement(stmt)) return stmt
    if (ts.isBlock(stmt)) {
        return stmt.statements.find(ts.isReturnStatement)
    }
    return null
}

function renderMaybeJsx(sf, expr) {
    if (!expr) return ""
    const unwrapped = unwrap(expr)
    return isJsx(unwrapped)
        ? jsxToSvelte(sf, unwrapped, 0, { inMap: false })
        : `{${printExpr(sf, unwrapped)}}`
}

function tagName(sf, tag) {
    if (ts.isIdentifier(tag)) return tag.text
    if (ts.isPropertyAccessExpression(tag)) {
        return `${tagName(sf, tag.expression)}.${tag.name.text}`
    }
    if (ts.isJsxNamespacedName?.(tag)) {
        return `${tag.namespace.text}:${tag.name.text}`
    }
    return tag.getText ? tag.getText(sf) : print(sf, tag)
}

function isHtmlTag(name) {
    return name === name.toLowerCase() && !name.includes(".")
}

function isMotionTag(name) {
    return name.startsWith("motion.") || name.startsWith("m.") || name === "Motion"
}

function jsxToSvelte(sf, node, indent, ctx) {
    node = unwrap(node)
    const pad = "    ".repeat(indent)
    if (ts.isJsxFragment(node)) {
        return convertChildren(sf, node.children, indent, ctx)
    }
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxElement(node)) {
        const open = ts.isJsxElement(node) ? node.openingElement : node
        const name = tagName(sf, open.tagName)
        if (name === "style") {
            const children = ts.isJsxElement(node) ? node.children : []
            const expr = children.find((child) => ts.isJsxExpression(child) && child.expression)
            if (expr?.expression) {
                return `${pad}<svelte:head>\n${pad}    {@html "<style>" + (${printExpr(sf, expr.expression)}) + "</style>"}\n${pad}</svelte:head>`
            }
        }
        if (name === "Fragment" || name === "React.Fragment") {
            return ts.isJsxElement(node)
                ? convertChildren(sf, node.children, indent, ctx)
                : ""
        }

        const attrs = []
        let keyExpr = null
        let refExpr = null
        for (const attr of open.attributes.properties) {
            if (ts.isJsxSpreadAttribute(attr)) {
                attrs.push(`{...${printExpr(sf, attr.expression)}}`)
                continue
            }
            if (!ts.isJsxAttribute(attr)) continue
            const attrName = attr.name.getText(sf)
            if (attrName === "key") {
                keyExpr = attr.initializer
                    ? ts.isJsxExpression(attr.initializer)
                        ? printExpr(sf, attr.initializer.expression)
                        : print(sf, attr.initializer)
                    : "true"
                continue
            }
            if (attrName === "ref") {
                refExpr = attr.initializer
                    ? ts.isJsxExpression(attr.initializer)
                        ? printExpr(sf, attr.initializer.expression)
                        : print(sf, attr.initializer)
                    : "null"
                continue
            }
            attrs.push(convertAttr(sf, attr, name))
        }

        if (refExpr) {
            if (isHtmlTag(name)) {
                attrs.unshift(`{@attach asRef(${refExpr})}`)
            } else {
                attrs.unshift(`ref={${refExpr}}`)
            }
        }

        const attrStr = attrs.length ? " " + attrs.join(" ") : ""
        let rendered
        if (ts.isJsxSelfClosingElement(node) || VOID_TAGS.has(name)) {
            rendered = `<${name}${attrStr} />`
        } else {
            const inner = convertChildren(sf, node.children, indent + 1, { inMap: false })
            if (!inner.trim()) {
                rendered = `<${name}${attrStr}></${name}>`
            } else if (!inner.includes("\n") && inner.trim().length < 80) {
                rendered = `<${name}${attrStr}>${inner.trim()}</${name}>`
            } else {
                rendered = `<${name}${attrStr}>\n${inner}\n${pad}</${name}>`
            }
        }
        const line = `${pad}${rendered}`
        if (ctx.inMap && keyExpr) {
            ctx.eachKey = keyExpr
            return line
        }
        if (keyExpr && !/^[`'"]/.test(keyExpr)) {
            return `${pad}{#key ${keyExpr}}\n${line}\n${pad}{/key}`
        }
        return line
    }
    return `${pad}{${printExpr(sf, node)}}`
}

function convertAttr(sf, attr, tag) {
    const rawName = attr.name.getText(sf)
    let name = ATTR_MAP[rawName] || DOM_EVENTS[rawName] || rawName
    if (!attr.initializer) return name
    if (ts.isStringLiteral(attr.initializer) || ts.isNoSubstitutionTemplateLiteral(attr.initializer)) {
        const value = attr.initializer.text.replace(/"/g, "&quot;")
        return `${name}="${value}"`
    }
    if (ts.isJsxExpression(attr.initializer)) {
        if (!attr.initializer.expression) return name
        let expr = printExpr(sf, attr.initializer.expression)
        if (name === "style" && isHtmlTag(tag)) {
            return `style={css(${expr})}`
        }
        if (ts.isIdentifier(attr.initializer.expression) && attr.initializer.expression.text === name) {
            return `{${name}}`
        }
        return `${name}={${expr}}`
    }
    return `${name}={${print(sf, attr.initializer)}}`
}

function convertChildren(sf, children, indent, ctx) {
    const parts = []
    for (const child of children) {
        if (ts.isJsxText(child)) {
            const text = child.getText(sf).replace(/\t/g, "    ")
            if (text.trim()) parts.push("    ".repeat(indent) + text.trim())
            continue
        }
        if (ts.isJsxExpression(child)) {
            if (!child.expression) continue
            const converted = convertJsxExpression(sf, child.expression, indent, ctx)
            if (converted) parts.push(converted)
            continue
        }
        if (isJsx(child)) {
            parts.push(jsxToSvelte(sf, child, indent, ctx))
        }
    }
    return parts.join("\n")
}

function helperCallToTag(sf, expr, indent) {
    if (!ts.isCallExpression(expr) || !ts.isIdentifier(expr.expression)) return null
    const name = expr.expression.text
    if (!emitCtx.helperNames.includes(name)) return null
    const tag = pascal(name)
    const params = emitCtx.helperParams[name] || []
    const attrs = expr.arguments
        .map((arg, i) => `${params[i] || `arg${i}`}={${printExpr(sf, arg)}}`)
        .join(" ")
    return `${"    ".repeat(indent)}<${tag}${attrs ? " " + attrs : ""} />`
}

function convertJsxExpression(sf, expr, indent, ctx) {
    const pad = "    ".repeat(indent)
    expr = unwrap(expr)
    if (ts.isIdentifier(expr) && expr.text === "children" && emitCtx.childrenIsSnippet) {
        return `${pad}{@render children?.()}`
    }
    const helperTag = helperCallToTag(sf, expr, indent)
    if (helperTag) return helperTag
    if (
        ts.isBinaryExpression(expr) &&
        expr.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken
    ) {
        const right = unwrap(expr.right)
        if (isJsx(right) || helperCallToTag(sf, right, 0)) {
            const inner = isJsx(right)
                ? jsxToSvelte(sf, right, indent + 1, { inMap: false })
                : helperCallToTag(sf, right, indent + 1)
            return `${pad}{#if ${printExpr(sf, expr.left)}}\n${inner}\n${pad}{/if}`
        }
    }
    if (ts.isConditionalExpression(expr)) {
        const a = unwrap(expr.whenTrue)
        const b = unwrap(expr.whenFalse)
        if (isJsx(a) || isJsx(b) || isNullish(a) || isNullish(b)) {
            let out = `${pad}{#if ${printExpr(sf, expr.condition)}}\n`
            if (isJsx(a)) out += jsxToSvelte(sf, a, indent + 1, { inMap: false })
            else if (!isNullish(a)) out += `${pad}    {${printExpr(sf, a)}}`
            if (!isNullish(b)) {
                out += `\n${pad}{:else}\n`
                if (isJsx(b)) out += jsxToSvelte(sf, b, indent + 1, { inMap: false })
                else out += `${pad}    {${printExpr(sf, b)}}`
            }
            out += `\n${pad}{/if}`
            return out
        }
    }
    if (ts.isCallExpression(expr) && ts.isPropertyAccessExpression(expr.expression) && expr.expression.name.text === "map") {
        return convertMap(sf, expr, indent)
    }
    if (isJsx(expr)) return jsxToSvelte(sf, expr, indent, ctx)
    return `${pad}{${printExpr(sf, expr)}}`
}

function convertMap(sf, call, indent) {
    const pad = "    ".repeat(indent)
    const arr = printExpr(sf, call.expression.expression)
    const fn = unwrap(call.arguments[0])
    if (!isFunctionLike(fn)) {
        return `${pad}{${printExpr(sf, call)}}`
    }
    const item = fn.parameters[0] ? print(sf, fn.parameters[0].name) : "item"
    const index = fn.parameters[1] ? print(sf, fn.parameters[1].name) : null
    const mapCtx = { inMap: true, eachKey: null }
    let jsxNode = null
    if (!ts.isBlock(fn.body)) {
        jsxNode = unwrap(fn.body)
    } else {
        const ret = fn.body.statements.find(ts.isReturnStatement)
        jsxNode = ret ? unwrap(ret.expression) : null
    }
    const inner = jsxNode && isJsx(jsxNode)
        ? jsxToSvelte(sf, jsxNode, indent + 1, mapCtx)
        : `${pad}    {${printExpr(sf, fn.body)}}`
    const keyIndex = index || "_i"
    const as = mapCtx.eachKey && index ? `${item}, ${index}` : `${item}, ${keyIndex}`
    const key = mapCtx.eachKey || keyIndex
    return `${pad}{#each ${arr} as ${as} (${key})}\n${inner}\n${pad}{/each}`
}

function usesCssOrRef(template, script) {
    return {
        css: /\bcss\(/.test(template) || /\bcss\(/.test(script),
        asRef: /\basRef\(/.test(template) || /\basRef\(/.test(script),
    }
}

function indentBlock(text, n = 4) {
    const pad = " ".repeat(n)
    return text
        .split("\n")
        .map((line) => (line.trim().length ? pad + line : line))
        .join("\n")
}

function dedupeImports(lines) {
    const named = new Map()
    const other = []
    for (const line of lines.filter(Boolean)) {
        const match = line.match(/^import (type )?\{([^}]+)\} from "([^"]+)"$/)
        if (match) {
            const from = match[3]
            if (!named.has(from)) named.set(from, { values: new Set(), types: new Set() })
            const bucket = match[1] ? named.get(from).types : named.get(from).values
            for (const name of match[2].split(",")) {
                const trimmed = name.trim()
                if (trimmed) bucket.add(trimmed)
            }
        } else if (!other.includes(line)) {
            other.push(line)
        }
    }
    const merged = []
    for (const [from, { values, types }] of named) {
        if (values.size) merged.push(`import { ${[...values].join(", ")} } from "${from}"`)
        if (types.size) merged.push(`import type { ${[...types].join(", ")} } from "${from}"`)
    }
    return [...merged, ...other]
}

function splitImportLines(line) {
    return line ? line.split("\n").filter(Boolean) : []
}

function injectPortHelpers(code) {
    const needed = PORT_HELPERS.filter((fn) => new RegExp(`\\b${fn}\\b`).test(code))
    if (!needed.length) return code
    return `import { ${needed.join(", ")} } from "$lib/react-port"\n` + code
}

function stripExport(text) {
    return text.replace(/^export\s+/gm, "")
}

function prependExport(text) {
    const match = text.match(/^(\s*(?:\/\*[\s\S]*?\*\/\s*|\/\/[^\n]*\n\s*)*)/)
    const comments = match?.[1] || ""
    const rest = text.slice(comments.length)
    if (rest.startsWith("export ")) return text
    return comments + "export " + rest
}

function emitComponent({
    sf,
    name,
    fn,
    exampleName,
    isApp,
    sharedNames,
    helperNames,
    imports,
    inlinedShared = "",
}) {
    const props = isApp ? "" : propsLine(sf, fn)
    emitCtx.childrenIsSnippet = /\bchildren\b/.test(props)
    emitCtx.propNames = isApp ? [] : propNamesFromFn(fn)
    emitCtx.reactiveNames = []
    effectOnceId = 0
    const { script, template } = convertFnBody(sf, fn)
    const helpers = usesCssOrRef(template, script + inlinedShared)
    const importLines = []
    for (const stmt of imports) {
        importLines.push(...splitImportLines(rewriteImport(sf, stmt)))
    }
    if (helpers.css || helpers.asRef) {
        const names = [
            helpers.css ? "css" : null,
            helpers.asRef ? "asRef" : null,
        ].filter(Boolean)
        importLines.push(`import { ${names.join(", ")} } from "$lib/react-port"`)
    }
    const portFns = PORT_HELPERS.filter((fn) =>
        new RegExp(`\\b${fn}\\b`).test(script + "\n" + template + "\n" + inlinedShared)
    )
    if (portFns.length) {
        importLines.push(`import { ${portFns.join(", ")} } from "$lib/react-port"`)
    }
    if (sharedNames.length) {
        const used = sharedNames.filter((n) =>
            new RegExp(`\\b${n}\\b`).test(script + "\n" + template + "\n" + props)
        )
        if (used.length) {
            const rel = isApp ? `./_port/${exampleName}/shared` : `./shared`
            importLines.push(`import { ${[...new Set(used)].join(", ")} } from "${rel}"`)
        }
    }
    if (isApp) {
        for (const helper of helperNames) {
            if (helper === "App") continue
            if (new RegExp(`\\b(${helper}|${pascal(helper)})\\b`).test(template + script)) {
                importLines.push(
                    `import ${pascal(helper)} from "./_port/${exampleName}/${helper}.svelte"`
                )
            }
        }
    } else {
        for (const helper of helperNames) {
            if (helper === "App") continue
            if (helper === name && !template.includes(`<${pascal(helper)}`)) continue
            if (new RegExp(`\\b(${helper}|${pascal(helper)})\\b`).test(template + script)) {
                importLines.push(`import ${pascal(helper)} from "./${helper}.svelte"`)
            }
        }
    }

    const parts = [...dedupeImports(importLines)]
    if (props) parts.push(props)
    const body = [inlinedShared, script].filter((chunk) => chunk && chunk.trim() && chunk.trim() !== ";")
    if (body.length) parts.push(body.join("\n"))
    return `<script lang="ts">\n${indentBlock(parts.join("\n\n"))}\n</script>\n\n${template}\n`
        .replaceAll("./inc/dynamic-features", "./_port/LazyMotion-async/dynamic-features")
        .replaceAll("this.props.", "")
}

function collectSharedNames(stmt) {
    const names = []
    if (ts.isVariableStatement(stmt)) {
        for (const decl of stmt.declarationList.declarations) {
            if (ts.isIdentifier(decl.name)) names.push(decl.name.text)
            if (ts.isObjectBindingPattern(decl.name) || ts.isArrayBindingPattern(decl.name)) {
                for (const el of decl.name.elements) {
                    if (el.dotDotDotToken) continue
                    const n = el.name || el
                    if (ts.isIdentifier(n)) names.push(n.text)
                }
            }
        }
    } else if (ts.isFunctionDeclaration(stmt) && stmt.name) {
        names.push(stmt.name.text)
    }
    return names
}

function emitShared(sf, { imports, shared, typeStmts }, { exported = true } = {}) {
    const lines = []
    for (const stmt of imports) {
        lines.push(...splitImportLines(rewriteImport(sf, stmt)))
    }
    for (const stmt of typeStmts) {
        let text = sanitizeTypes(print(sf, stmt))
        if (exported) text = prependExport(text)
        else text = stripExport(text)
        lines.push(text)
    }
    const names = []
    for (const stmt of shared) {
        if (ts.isExportAssignment(stmt)) continue
        let text = sanitizeTypes(print(sf, stmt)).trim()
        if (!text || text === ";") continue
        if (ts.isVariableStatement(stmt) || ts.isFunctionDeclaration(stmt)) {
            names.push(...collectSharedNames(stmt))
            text = exported ? prependExport(text) : stripExport(text)
            if (ts.isFunctionDeclaration(stmt) && stmt.name?.text === "shuffle") {
                const param = stmt.parameters[0] && ts.isIdentifier(stmt.parameters[0].name)
                    ? stmt.parameters[0].name.text
                    : "array"
                text = text.replace(/\{/, `{\n    ${param} = Array.from(${param})`)
            }
        }
        lines.push(text)
    }
    return { code: injectPortHelpers(dedupeImports(lines.filter(Boolean)).join("\n") + "\n"), names }
}

function convertFile(filePath) {
    const exampleName = path.basename(filePath, ".tsx")
    if (onlySet.size && !onlySet.has(exampleName)) return false
    const source = fs.readFileSync(filePath, "utf8")
    const sf = parse(filePath, source)
    const { components, shared, typeStmts, imports } = collectComponents(sf)
    const app = components.find((c) => c.name === "App")
    if (!app) {
        console.warn("No App in", exampleName)
        return false
    }
    const helpers = components.filter((c) => c.name !== "App")
    const helperNames = helpers.map((c) => c.name)
    emitCtx.helperNames = helperNames
    emitCtx.helperParams = {}
    for (const helper of helpers) {
        emitCtx.helperParams[helper.name] = helper.fn.parameters.map((param) =>
            ts.isIdentifier(param.name) ? param.name.text : "props"
        )
    }
    const portDir = path.join(svelteDir, "_port", exampleName)
    let sharedNames = []
    let inlinedShared = ""

    if (helpers.length) {
        fs.mkdirSync(portDir, { recursive: true })
        if (shared.length || typeStmts.length) {
            const emitted = emitShared(sf, { imports, shared, typeStmts }, { exported: true })
            sharedNames = emitted.names
            fs.writeFileSync(path.join(portDir, "shared.ts"), emitted.code)
        }
        for (const helper of helpers) {
            const code = emitComponent({
                sf,
                name: helper.name,
                fn: helper.fn,
                exampleName,
                isApp: false,
                sharedNames,
                helperNames,
                imports,
            })
            fs.writeFileSync(path.join(portDir, `${helper.name}.svelte`), code)
        }
    } else if (shared.length || typeStmts.length) {
        const emitted = emitShared(sf, { imports, shared, typeStmts }, { exported: false })
        inlinedShared = emitted.code
            .split("\n")
            .filter((line) => line && !line.startsWith("import "))
            .join("\n")
    }

    const appCode = emitComponent({
        sf,
        name: "App",
        fn: app.fn,
        exampleName,
        isApp: true,
        sharedNames,
        helperNames,
        imports,
        inlinedShared,
    })
    fs.writeFileSync(path.join(svelteDir, `${exampleName}.svelte`), appCode)
    return true
}

if (!onlySet.size) {
    const portRoot = path.join(svelteDir, "_port")
    if (fs.existsSync(portRoot)) fs.rmSync(portRoot, { recursive: true, force: true })
}

const files = fs.readdirSync(reactDir).filter((f) => f.endsWith(".tsx"))
let converted = 0
for (const file of files) {
    if (convertFile(path.join(reactDir, file))) converted++
}

const incSrc = path.join(reactDir, "inc/dynamic-features.ts")
if (fs.existsSync(incSrc)) {
    const destDir = path.join(svelteDir, "_port/LazyMotion-async")
    fs.mkdirSync(destDir, { recursive: true })
    fs.writeFileSync(
        path.join(destDir, "dynamic-features.ts"),
        fs.readFileSync(incSrc, "utf8").replaceAll("framer-motion", "motion-s")
    )
}

console.log("ported", converted, "examples")
