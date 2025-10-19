

<template>
  <v-dialog v-model="dialog" max-width="700px">
    <v-card rounded="lg">
      <v-card-title class="d-flex align-center justify-space-between bg-primary">
        <div class="font-weight-bold text-white">
         Просмотр вакансии
        </div>
        <v-btn 
          icon="mdi-close" 
          size="small" 
          variant="text" 
          color="white"
          @click="dialog = false"/>
      </v-card-title>

      <div class="pa-5 bg-grey-lighten-4">
        <div class="d-flex align-center">
          <v-icon color="primary" size="large" class="mr-3" icon="mdi-cash-multiple"/>
          <div>
            <div class="text-caption text-grey">Зарплата</div>
            <div class="text-h6 font-weight-bold text-primary">
              {{ vacancyData.salary ? `${vacancyData.salary.toLocaleString()} ₽` : 'отсутствует' }}
            </div>
          </div>
        </div>
        <div class="text-caption text-grey mt-2">
          Зарплата всегда возвращается (обязательное поле по ТЗ)
        </div>
      </div>

      <v-card-text class="pa-6">
        <div v-if="!loading">
          <div  class="mb-5">
            <div class="text-grey mb-2">Название вакансии</div>
            <div class="text-body-1" style="white-space: pre-line;" v-if="vacancyData.title">
              {{ vacancyData.title }}
            </div>
            <div v-else class="text-body-1 text-red">
              Описание не включено в выборку
            </div>
          </div>

          <div  class="mb-5">
            <div class="text-grey mb-2">Описание вакансии</div>
            <div class="text-body-1" style="white-space: pre-line;" v-if="vacancyData.description">
              {{ vacancyData.description }}
            </div>
            <div v-else class="text-body-1 text-red">
              Описание не включено в выборку
            </div>
          </div>
        </div>
        
        <div v-else class="d-flex align-center justify-center py-10">
          <v-progress-circular indeterminate size="50" color="primary" width="5"/>
        </div>

        <v-divider class="my-5"/>

        <div class="text-caption text-grey mb-3">
          Опциональные поля (демонстрация параметра fields):
        </div>

        <v-select
            chips
            closable-chips
            density="compact"
            placeholder="Параметры"
            hide-details
            rounded="lg"
            multiple
            clearable
            v-model="fields"
            :items="fieldsOptions"
            variant="outlined"
            color="primary"/>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "vacancyDetailDialog",
  props: ['currentId', 'dialogVacancy'],
  data: () => ({
    dialog: false,
    fields: [],
    loading: false,
    fieldsOptions: [
      {title: 'Название', value: 'title'},
      {title: 'Описание', value: 'description'},
    ],
    vacancyData: {
      title: '',
      description: '',
      salary: null,
    }
  }),
  methods: {
    async getCurrentVacancy() {
      try {
        this.loading = true;
        
        const params = this.fields.length > 0 ? { fields: this.fields.join(',') } : {};

        const response = await this.$api.get(`/vacancy/${this.currentId}`, params);
        
        if (response.success) {
          this.vacancyData = response.data;
        }
      } catch (err) {
        console.error('Ошибка загрузки вакансии:', err);
      } finally {
        this.loading = false;
      }
    }
  },
  watch: {
    dialogVacancy(val) {
      this.dialog = val
    },
    dialog(val){
      if(val) this.getCurrentVacancy()
      else this.$emit('closedDialog', true)
    },
    fields(val){
      this.getCurrentVacancy();
    }
  }
}
</script>
<style scoped>

</style>