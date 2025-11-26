<template>
  <div class="post-view">
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">جاري التحميل...</span>
      </div>
    </div>

    <div v-else-if="error" class="alert alert-danger">
      {{ error }}
    </div>

    <div v-else-if="post" class="post-content">
      <div class="post-header mb-4">
        <h1 class="post-title">{{ post.title }}</h1>

        <div class="post-meta mb-3">
          <span class="badge bg-primary me-2">
            <router-link :to="'/category/' + post.category.slug" class="text-white">
              {{ post.category.name }}
            </router-link>
          </span>

          <span class="text-muted me-3">
            <i class="far fa-calendar"></i> {{ formatDate(post.date) }}
          </span>

          <span class="text-muted">
            <i class="far fa-user"></i> {{ post.author }}
          </span>
        </div>

        <div class="post-tags mb-3">
          <router-link 
            v-for="tag in post.tags" 
            :key="tag.id"
            :to="'/tag/' + tag.slug"
            class="badge bg-secondary me-1 text-white"
          >
            #{{ tag.name }}
          </router-link>
        </div>
      </div>

      <div class="post-image mb-4">
        <img :src="post.image" class="img-fluid rounded" :alt="post.title">
      </div>

      <div class="post-body" v-html="compiledMarkdown"></div>

      <div class="post-navigation mt-5">
        <div class="row">
          <div class="col-md-6">
            <div v-if="previousPost" class="card mb-3">
              <div class="card-body">
                <h6 class="card-subtitle mb-2 text-muted">المقال السابق</h6>
                <router-link :to="'/blog/' + previousPost.slug" class="card-link">
                  {{ previousPost.title }}
                </router-link>
              </div>
            </div>
          </div>

          <div class="col-md-6">
            <div v-if="nextPost" class="card mb-3">
              <div class="card-body">
                <h6 class="card-subtitle mb-2 text-muted">المقال التالي</h6>
                <router-link :to="'/blog/' + nextPost.slug" class="card-link">
                  {{ nextPost.title }}
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="post-comments mt-5">
        <h3>التعليقات</h3>

        <div class="comment-form mb-4">
          <form @submit.prevent="submitComment">
            <div class="mb-3">
              <label for="name" class="form-label">الاسم</label>
              <input type="text" class="form-control" id="name" v-model="comment.name" required>
            </div>

            <div class="mb-3">
              <label for="email" class="form-label">البريد الإلكتروني</label>
              <input type="email" class="form-control" id="email" v-model="comment.email" required>
            </div>

            <div class="mb-3">
              <label for="message" class="form-label">التعليق</label>
              <textarea class="form-control" id="message" rows="4" v-model="comment.message" required></textarea>
            </div>

            <button type="submit" class="btn btn-primary">إرسال التعليق</button>
          </form>
        </div>

        <div class="comments-list">
          <div v-if="comments.length === 0" class="alert alert-info">
            لا توجد تعليقات بعد. كن أول من يعلق!
          </div>

          <div v-else>
            <div v-for="(comment, index) in comments" :key="index" class="card mb-3">
              <div class="card-body">
                <h6 class="card-title">{{ comment.name }}</h6>
                <p class="card-text">{{ comment.message }}</p>
                <small class="text-muted">{{ formatDate(comment.date) }}</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="alert alert-warning">
      لم يتم العثور على المقال المطلوب.
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { marked } from 'marked'
import Prism from 'prismjs'
import 'prismjs/themes/prism-tomorrow.css'
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-css'

export default {
  name: 'PostView',
  props: {
    slug: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      comment: {
        name: '',
        email: '',
        message: ''
      },
      comments: [
        {
          name: 'أحمد محمد',
          email: 'ahmed@example.com',
          message: 'مقال رائع ومفيد جداً، شكراً على المجهود.',
          date: '2023-06-16'
        },
        {
          name: 'سارة أحمد',
          email: 'sara@example.com',
          message: 'أود أن أرى المزيد من المقالات حول هذا الموضوع.',
          date: '2023-06-17'
        }
      ]
    }
  },
  computed: {
    ...mapState(['posts', 'loading', 'error']),
    ...mapGetters(['getPostBySlug']),

    post() {
      return this.getPostBySlug(this.slug)
    },

    compiledMarkdown() {
      if (!this.post) return ''

      const html = marked(this.post.content)

      // تطبيق Prism على كود HTML بعد تحديث DOM
      this.$nextTick(() => {
        Prism.highlightAll()
      })

      return html
    },

    previousPost() {
      if (!this.post) return null

      const currentIndex = this.posts.findIndex(p => p.id === this.post.id)
      return currentIndex > 0 ? this.posts[currentIndex - 1] : null
    },

    nextPost() {
      if (!this.post) return null

      const currentIndex = this.posts.findIndex(p => p.id === this.post.id)
      return currentIndex < this.posts.length - 1 ? this.posts[currentIndex + 1] : null
    }
  },
  created() {
    if (this.posts.length === 0) {
      this.$store.dispatch('fetchPosts')
    }
  },
  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' }
      return new Date(dateString).toLocaleDateString('ar-SA', options)
    },

    submitComment() {
      // في تطبيق حقيقي، ستقوم بإرسال التعليق إلى الخادم
      const newComment = {
        ...this.comment,
        date: new Date().toISOString().split('T')[0]
      }

      this.comments.unshift(newComment)

      // إعادة تعيين نموذج التعليق
      this.comment = {
        name: '',
        email: '',
        message: ''
      }

      alert('تم إرسال تعليقك بنجاح!')
    }
  }
}
</script>

<style lang="scss" scoped>
.post-view {
  margin-top: 2rem;
}

.post-title {
  font-weight: bold;
  margin-bottom: 1rem;
}

.post-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
}

.post-image img {
  max-height: 400px;
  object-fit: cover;
  width: 100%;
}

.post-body {
  line-height: 1.8;

  :deep(h1), :deep(h2), :deep(h3), :deep(h4), :deep(h5), :deep(h6) {
    margin-top: 1.5rem;
    margin-bottom: 1rem;
  }

  :deep(p) {
    margin-bottom: 1rem;
  }

  :deep(pre) {
    background-color: #2d2d2d;
    color: #ccc;
    padding: 1rem;
    border-radius: 5px;
    overflow-x: auto;
    margin: 1rem 0;
  }

  :deep(code) {
    background-color: #f5f5f5;
    padding: 0.2rem 0.4rem;
    border-radius: 3px;
    font-family: monospace;
  }

  :deep(blockquote) {
    border-right: 4px solid #ddd;
    padding-right: 1rem;
    margin: 1rem 0;
    color: #666;
  }

  :deep(img) {
    max-width: 100%;
    height: auto;
    margin: 1rem 0;
    border-radius: 5px;
  }
}

.post-navigation {
  border-top: 1px solid #eee;
  padding-top: 1.5rem;
}

.comment-form {
  background-color: #f9f9f9;
  padding: 1.5rem;
  border-radius: 5px;
}

.comments-list .card {
  border-right: 3px solid #0d6efd;
}
</style>
