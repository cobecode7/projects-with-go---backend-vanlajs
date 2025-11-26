
<template>
  <header class="header">
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container">
        <router-link class="navbar-brand" to="/">مدونتي</router-link>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <AuthNav />

          <form class="d-flex" @submit.prevent="searchPosts">
            <input class="form-control me-2" type="search" placeholder="البحث..." aria-label="Search" v-model="searchQuery">
            <button class="btn btn-outline-light" type="submit">بحث</button>
          </form>
        </div>
      </div>
    </nav>
  </header>
</template>

<script>
import AuthNav from '../auth/AuthNav.vue'

export default {
  name: 'Header',
  components: {
    AuthNav
  },
  data() {
    return {
      searchQuery: ''
    }
  },
  methods: {
    searchPosts() {
      if (this.searchQuery.trim()) {
        this.$router.push({
          name: 'blog',
          query: { search: this.searchQuery }
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.header {
  margin-bottom: 2rem;
}

.navbar-brand {
  font-weight: bold;
  font-size: 1.5rem;
}
</style>
