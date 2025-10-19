import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import * as labsComponents from 'vuetify/labs/components'
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((app) => {
    const vuetify = createVuetify({
        components: {
            ...labsComponents,
        },
        theme: {
            defaultTheme: 'light',
            themes: {
                light: {
                    colors: {
                        primary: '#81BB3C',
                        secondary: '#144194',
                        main: '#fff',

                        background: '#F7F9FB',
                        tonalBackground: '#8E8E93',
                    },
                },
                dark: {
                    colors: {
                        primary: '#81BB3C',
                        secondary: '#144194',
                        main: '#2C2C2E',

                        background: '#1B1B1D',
                        tonalBackground: '#fff',
                    },
                }
            },
        }
    })
    app.vueApp.use(vuetify)
})