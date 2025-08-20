
<script lang="ts">
  let count: number = $state(0);
  const increment = () => count += 1;
  const decrement = () => count -= 1;
  const reset = () => count = 0;
</script>

<div>
  <button onclick={decrement}>-</button>
  <button onclick={increment}>count is {count}</button>
  <button onclick={reset}>Reset</button>
</div>
