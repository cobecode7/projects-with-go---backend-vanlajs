<script>
  import Router from "svelte-spa-router";
  import routes from "./routes.js";
  import Layout from "./components/layout/Layout.svelte";
</script>

<Layout>
  <Router {routes} />
</Layout>

<style>
  :global(body) {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
  }
  
  :global(*) {
    box-sizing: border-box;
  }
</style>