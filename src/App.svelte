<script lang="ts">
  import svelteLogo from './assets/svelte.svg'
  import viteLogo from '/vite.svg'
  import Counter from './lib/Counter.svelte'
</script>

<svelte:head>
  <title>Vite + Svelte + TS</title>
</svelte:head>

<main class="app-container">
  <header class="logo-container">
    <a href="https://vite.dev" target="_blank" rel="noreferrer" class="logo-link">
      <img src={viteLogo} class="logo vite-logo" alt="Vite Logo" />
    </a>
    <a href="https://svelte.dev" target="_blank" rel="noreferrer" class="logo-link">
      <img src={svelteLogo} class="logo svelte-logo" alt="Svelte Logo" />
    </a>
  </header>

  <h1 class="app-title">Vite + Svelte</h1>

  <section class="card">
    <Counter />
  </section>

  <section class="info-section">
    <p class="info-text">
      Check out <a href="https://github.com/sveltejs/kit#readme" target="_blank" rel="noreferrer">
        SvelteKit
      </a>, the official Svelte app framework powered by Vite!
    </p>

    <p class="read-the-docs">
      Click on the Vite and Svelte logos to learn more
    </p>
  </section>
</main>

<style lang="scss">
  @use './styles/tokens' as *;

  :root {
    --color-primary: #646cff;
    --color-secondary: #ff3e00;
    --color-primary-glow: #646cffaa;
    --color-secondary-glow: #ff3e00aa;
    --color-text-muted: #888;
  }

  .app-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }

  .logo-container {
    display: flex;
    gap: 2rem;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
  }

  .logo-link {
    display: block;
    transition: transform 0.3s ease;
    
    &:hover {
      transform: translateY(-2px);
    }
  }

  .logo {
    height: 6em;
    padding: 1.5rem;
    will-change: filter;
    transition: filter 0.3s ease;
    border-radius: 0.5rem;
    
    &:hover {
      filter: drop-shadow(0 0 2em var(--color-primary-glow, #646cffaa));
    }
  }

  .svelte-logo:hover {
    filter: drop-shadow(0 0 2em var(--color-secondary-glow, #ff3e00aa));
  }

  .app-title {
    font-size: 3rem;
    font-weight: 700;
    margin: 0;
    background: linear-gradient(135deg, var(--color-primary, #646cff), var(--color-secondary, #ff3e00));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .info-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    max-width: 42rem;
    text-align: center;
  }

  .info-text {
    font-size: 1.125rem;
    line-height: 1.75;
    margin: 0;
  }

  .read-the-docs {
    color: var(--color-text-muted, #888);
    font-size: 0.875rem;
    margin: 0;
  }

  // Responsive design
  @media (max-width: 768px) {
    .logo-container {
      gap: 1.5rem;
    }

    .logo {
      height: 5em;
      padding: 1rem;
    }

    .app-title {
      font-size: 2.5rem;
    }
  }

  @media (max-width: 480px) {
    .app-container {
      gap: 1.5rem;
    }

    .logo-container {
      gap: 1rem;
    }

    .logo {
      height: 4em;
      padding: 0.75rem;
    }

    .app-title {
      font-size: 2rem;
    }

    .info-section {
      gap: 0.75rem;
    }
  }
</style>
