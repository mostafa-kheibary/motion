<script>
  import { exampleNames } from "$lib/catalog"
</script>

<div>
  <h2>Motion Playground</h2>
  <p>
    You can edit any of these in the
    <code>dev/svelte/src/examples</code>
    folder.
  </p>
  <ul>
    {#each exampleNames as filename (filename)}
      <li>
        <a href="/examples/{filename}">{filename}</a>
      </li>
    {/each}
  </ul>
</div>
