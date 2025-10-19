
<template>
  <v-app-bar class="app-bar">
    <template #title>
     <div class="logo">
       <v-img src="/fixPriceLogo.svg"/>
     </div>
    </template>
  </v-app-bar>
</template>
<script setup>
</script>
<style scoped>
.app-bar {
  background-color: rgba(27,27,29,.8) !important;
}
.logo {
  max-width: 150px;
}
</style>