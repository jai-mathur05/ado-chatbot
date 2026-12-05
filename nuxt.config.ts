export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  modules: ['@nuxtjs/tailwindcss'],
  tailwindcss: { cssPath: '~/assets/css/main.css' },
  // Register components by file name: components/chat/ChatInput.vue -> <ChatInput>
  components: [{ path: '~/components', pathPrefix: false }],
  app: {
    head: {
      title: 'ADO AI Assistant',
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
  },
})
