<template>
  <NuxtLayout>
    <v-app>
      <AppBar/>
      <v-main>
        <NuxtPage/>
      </v-main>
      <AppFooter/>
    </v-app>
  </NuxtLayout>
</template>
<script setup lang="ts">
import AppBar from "~/components/AppBar.vue";
import AppFooter from "~/components/AppFooter.vue";
</script>