export default defineNuxtPlugin((nuxtApp) => {
    const config = useRuntimeConfig();
    const baseURL = config.public.apiBaseUrl;

    const api = {
        // get запрос
        get(url, params = {}) {
            return $fetch(url, {
                baseURL,
                method: 'GET',
                params
            });
        },

        // post запрос
        async post(url, data = {}) {
            try {
                const result = await $fetch(url, {
                    baseURL,
                    method: 'POST',
                    body: data
                });
                return { ok: true, data: result };
            } catch (error) {
                return {
                    ok: false, 
                    data: error.data || { errors: [] }
                };
            }
        },
    };

    return {
        provide: {
            api
        }
    };
});

