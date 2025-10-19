

<template>
  <v-app>
    <v-main>
      <v-container class="fill-height">
        <v-row align="center" justify="center">
          <v-col cols="12" sm="8" md="6" class="text-center">

              <v-img src="/common/pageNotFound.svg" alt="404" eager/>

            <div class="text-h4 font-weight-bold my-6">
              Страница не найдена
            </div>
            
            <v-btn
              size="large"
              color="primary"
              variant="flat"
              class="text-body-1"
              rounded="lg"
              @click="handleClearError">
              Вернуться на главную
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>
<script setup lang="ts">

const handleClearError = () => {
  clearError({ redirect: '/' });
};

</script>
<style scoped>
.fill-height {
  min-height: 100vh;
  display: flex;
  align-items: center;
}
</style>