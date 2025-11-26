
import { createStore } from 'vuex'
import axios from 'axios'
import auth from './modules/auth'

export default createStore({
  state: {
    posts: [],
    categories: [],
    tags: [],
    loading: false,
    error: null
  },
  mutations: {
    SET_POSTS(state, posts) {
      state.posts = posts
    },
    SET_CATEGORIES(state, categories) {
      state.categories = categories
    },
    SET_TAGS(state, tags) {
      state.tags = tags
    },
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    SET_ERROR(state, error) {
      state.error = error
    }
  },
  actions: {
    async fetchPosts({ commit }) {
      commit('SET_LOADING', true)
      try {
        // في تطبيق حقيقي، ستقوم بجلب البيانات من API
        // const response = await axios.get('/api/posts')
        // commit('SET_POSTS', response.data)

        // بيانات وهمية للعرض
        const mockPosts = [
          {
            id: 1,
            title: 'مقدمة إلى Vue.js',
            slug: 'intro-to-vuejs',
            excerpt: 'Vue.js هو إطار عمل تقدمي لبناء واجهات المستخدم.',
            content: '# مقدمة إلى Vue.jsVue.js هو إطار عمل تقدمي لبناء واجهات المستخدم. تم تصميمه ليكون قابلًا للتبني بشكل تدريجي، ويمكن استخدامه لبناء كل شيء من مكونات صغيرة إلى تطبيقات كاملة.',
            author: 'أحمد محمد',
            date: '2023-06-15',
            category: { id: 1, name: 'تطوير الويب', slug: 'web-development' },
            tags: [{ id: 1, name: 'Vue.js', slug: 'vuejs' }, { id: 2, name: 'JavaScript', slug: 'javascript' }],
            image: 'https://picsum.photos/seed/vuejs/800/400.jpg'
          },
          {
            id: 2,
            title: 'أفضل الممارسات في تطوير الواجهات الأمامية',
            slug: 'frontend-best-practices',
            excerpt: 'استكشف أفضل الممارسات لتطوير واجهات المستخدم الحديثة.',
            content: '# أفضل الممارسات في تطوير الواجهات الأماميةفي هذا المقال، سنتناول أفضل الممارسات التي يجب على مطوري الواجهات الأمامية اتباعها لإنشاء تطبيقات ويب حديثة وقابلة للصيانة.',
            author: 'سارة أحمد',
            date: '2023-06-10',
            category: { id: 1, name: 'تطوير الويب', slug: 'web-development' },
            tags: [{ id: 3, name: 'CSS', slug: 'css' }, { id: 4, name: 'HTML', slug: 'html' }],
            image: 'https://picsum.photos/seed/frontend/800/400.jpg'
          },
          {
            id: 3,
            title: 'فهم مفهوم التصميم المتجاوب',
            slug: 'understanding-responsive-design',
            excerpt: 'التصميم المتجاوب هو أساس تطوير الويب الحديث.',
            content: '# فهم مفهوم التصميم المتجاوبالتصميم المتجاوب (Responsive Design) هو نهج لتصميم المواقع الإلكترونية يجعلها تبدو جيدة على مختلف الأجهزة وأحجام الشاشات.',
            author: 'محمد علي',
            date: '2023-06-05',
            category: { id: 2, name: 'التصميم', slug: 'design' },
            tags: [{ id: 5, name: 'تصميم متجاوب', slug: 'responsive-design' }, { id: 3, name: 'CSS', slug: 'css' }],
            image: 'https://picsum.photos/seed/responsive/800/400.jpg'
          }
        ]

        commit('SET_POSTS', mockPosts)
      } catch (error) {
        commit('SET_ERROR', error.message)
      } finally {
        commit('SET_LOADING', false)
      }
    },
    async fetchCategories({ commit }) {
      try {
        // في تطبيق حقيقي، ستقوم بجلب البيانات من API
        // const response = await axios.get('/api/categories')
        // commit('SET_CATEGORIES', response.data)

        // بيانات وهمية للعرض
        const mockCategories = [
          { id: 1, name: 'تطوير الويب', slug: 'web-development', count: 5 },
          { id: 2, name: 'التصميم', slug: 'design', count: 3 },
          { id: 3, name: 'تطبيقات الموبايل', slug: 'mobile-apps', count: 2 }
        ]

        commit('SET_CATEGORIES', mockCategories)
      } catch (error) {
        commit('SET_ERROR', error.message)
      }
    },
    async fetchTags({ commit }) {
      try {
        // في تطبيق حقيقي، ستقوم بجلب البيانات من API
        // const response = await axios.get('/api/tags')
        // commit('SET_TAGS', response.data)

        // بيانات وهمية للعرض
        const mockTags = [
          { id: 1, name: 'Vue.js', slug: 'vuejs', count: 3 },
          { id: 2, name: 'JavaScript', slug: 'javascript', count: 5 },
          { id: 3, name: 'CSS', slug: 'css', count: 4 },
          { id: 4, name: 'HTML', slug: 'html', count: 6 },
          { id: 5, name: 'تصميم متجاوب', slug: 'responsive-design', count: 2 }
        ]

        commit('SET_TAGS', mockTags)
      } catch (error) {
        commit('SET_ERROR', error.message)
      }
    }
  },
  getters: {
    getPostBySlug: (state) => (slug) => {
      return state.posts.find(post => post.slug === slug)
    },
    getPostsByCategory: (state) => (categorySlug) => {
      return state.posts.filter(post => post.category.slug === categorySlug)
    },
    getPostsByTag: (state) => (tagSlug) => {
      return state.posts.filter(post =>
        post.tags.some(tag => tag.slug === tagSlug)
      )
    }
  },
  modules: {
    auth
  }
})
