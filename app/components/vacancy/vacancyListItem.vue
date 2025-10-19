<template>
  <v-list-item 
    class="bg-main mb-3 rounded-lg pa-5 border vacancy-item" 
    @click="openVacancyDetail">
    <template #title>
      <div class="text-h6 font-weight-bold text-grey-darken-4  mb-2">
        {{ vacancy.title }}
      </div>
    </template>
    
    <v-list-item-subtitle style="opacity: 1">
      <div class="d-flex align-center mb-3">
        <v-icon color="primary" size="small" class="mr-2">mdi-cash</v-icon>
        <span class="font-weight-bold text-body-1 text-primary">
          {{ vacancy.salary.toLocaleString() }}₽
        </span>
        <span class="text-caption text-grey ml-2">в месяц</span>
      </div>
      
      <div class="truncate-3 text-body-2 text-grey-darken-2">
        {{ vacancy.description }}
      </div>
    </v-list-item-subtitle>
  </v-list-item>
</template>



<script>
export default {
  props: ['vacancy'],
  data() {
    return {}
  },
  methods: {
    openVacancyDetail() {
      this.$emit('currentVacancy', this.vacancy.id)
    }
  }
}
</script>

<style scoped>
.truncate-3 {
  white-space: pre-line;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>