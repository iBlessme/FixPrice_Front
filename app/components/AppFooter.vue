<template>
  <v-footer color="grey-darken-4" class="pa-8">
    <v-container>
      <v-row align="center" justify="center">
        <v-col cols="12" class="text-center">
          <div class="text-h6 font-weight-bold mb-4">
            Тестовое задание от компании <span class="text-primary">FixPrice</span>
          </div>
          
          <div class="text-body-1 mb-4">
            <span class="font-weight-bold">Легавин Владислав</span>
          </div>
          
          <div class="d-flex justify-center align-center">
            <v-btn
              class="text-body-1"
              variant="text"
              color="white"
              prepend-icon="mdi-github"
              href="https://github.com/iBlessme/"
              target="_blank">
              GitHub
            </v-btn>
            
            <v-btn
              class="text-body-1"
              variant="text"
              color="white"
              prepend-icon="mdi-linkedin"
              href="https://hh.ru/resume/36ca7e8bff0cf033880039ed1f303459326475"
              target="_blank">
              HeadHunter
            </v-btn>
            
            <v-btn
              class="text-body-1"
              variant="text"
              color="white"
              prepend-icon="mdi-send"
              href="https://t.me/@iBlessme"
              target="_blank">
              Telegram
            </v-btn>
          </div>
          
          <v-divider class="my-4"/>
          
          <div class="text-caption ">
            Backend: Yii2 + MySQL | Frontend: Nuxt 3 + Vuetify | REST API
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script setup>
</script>

<style scoped>
.gap-4 {
  gap: 1rem;
}
</style>