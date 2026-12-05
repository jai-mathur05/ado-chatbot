import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        cobalt: {
          50: '#eef4fc',
          100: '#d9e6f8',
          600: '#0047AB',
          700: '#003a8c',
        },
      },
    },
  },
}
