import {
    animateVisualElement,
    createBox,
    ResolvedValues,
    TargetAndTransition,
    VisualElement,
} from "motion-dom"
import { makeUseVisualState } from "../../motion/utils/use-visual-state"
import { useConstant } from "../../utils/use-constant"

interface AnimatedStateOptions {
    initialState: ResolvedValues
}

const createObject = () => ({})

class StateVisualElement extends VisualElement<
    ResolvedValues,
    {},
    AnimatedStateOptions
> {
    type: "state"
    build() {}
    measureInstanceViewportBox = createBox
    resetTransform() {}
    restoreTransform() {}
    removeValueFromRenderState() {}
    renderInstance() {}
    scrapeMotionValuesFromProps() {
        return createObject()
    }
    getBaseTargetFromProps() {
        return undefined
    }

    readValueFromInstance(
        _state: ResolvedValues,
        key: string,
        options: AnimatedStateOptions
    ) {
        return options.initialState[key] || 0
    }

    sortInstanceNodePosition() {
        return 0
    }
}

const useVisualState = makeUseVisualState({
    scrapeMotionValuesFromProps: createObject,
    createRenderState: createObject,
})

export function useAnimatedState(initialState: any) {
    let animationState = $state({ ...initialState })
    const visualState = useVisualState({}, false)

    const element = useConstant(() => {
        return new StateVisualElement(
            {
                props: {
                    onUpdate: (v) => {
                        animationState = { ...v }
                    },
                },
                visualState,
                presenceContext: null,
            },
            { initialState }
        )
    })

    $effect.pre(() => {
        element.mount({})
        return () => element.unmount()
    })

    const startAnimation = (animationDefinition: TargetAndTransition) => {
        return animateVisualElement(element, animationDefinition)
    }

    return [animationState, startAnimation]
}
