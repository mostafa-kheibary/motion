<script>
	let { fn, children } = $props()
	;(() => fn?.())()
</script>
{@render children?.()}
