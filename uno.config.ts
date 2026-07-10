import presetWebFonts from '@unocss/preset-web-fonts'
import { defineConfig, presetWind4 } from 'unocss'

export default defineConfig({
  presets: [
    presetWind4({
      preflights: { 
        reset: true, 
        theme: true,
      } 
    }),
    presetWebFonts({
        provider: 'google',
        fonts: {
            sans: 'Poppins',
            mono: ['Fira Code', 'Fira Mono:400,700'],
        }
    }),
  ],
})