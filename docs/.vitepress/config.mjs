import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Hiba Studio',
  description: 'Creative Photography and Digital Design Portfolio',

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/about' },
      { text: 'Photography', link: '/photography' },
      { text: 'Projects', link: '/projects' },
      { text: 'Contact', link: '/contact' }
    ],

    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/bouz0035'
      }
    ],

    footer: {
      message: 'Designed and developed with creativity.',
      copyright: 'Copyright © 2026 Hiba Studio'
    },

    search: {
      provider: 'local'
    }
  }
})