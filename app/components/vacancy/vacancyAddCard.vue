<template>
    <div class="pa-5 bg-main rounded-lg border mt-6">

        <div class="font-weight-bold text-h6 d-flex align-center mb-4">
          <v-icon color="primary" class="mr-2" icon="mdi-plus"/>
          Добавление вакансии
        </div>

        <div class="mt-2">
            <v-avatar size="100%" rounded="0">
                <v-img src="/common/vacancyCreate.svg"/>
            </v-avatar>
        </div>

      <v-dialog v-model="dialog" max-width="700px">
        <template #activator="{props: createDialog}">
          <v-btn
              v-bind="createDialog"
              class="mt-2 text-body-1"
              block
              variant="flat"
              prepend-icon="mdi-plus"
              color="primary"
              rounded="lg">
            Добавить вакансию
          </v-btn>
        </template>
        
        <v-card rounded="lg">
          <v-card-title class="d-flex align-center justify-space-between bg-primary">
            <div class="text-h6 font-weight-bold text-white">
              Создание вакансии
            </div>
            <v-btn 
              icon="mdi-close"
              variant="text"
              size="small"
              color="white"
              @click="dialog = false"/>
          </v-card-title>
          
          <v-card-text class="pa-6">
            <div class="mb-4">
              <div class="text-body-2 text-grey-darken-3 mb-2">
                Название вакансии
              </div>
              <v-text-field 
                v-model="form.title"
                :error="!!error.title"
                :error-messages="error.title"
                color="primary"
                rounded="lg"
                bg-color="main"
                placeholder="Например: Fullstack-разработчик (Yii2, nuxt.js)"
                variant="outlined"
                hide-details="auto"/>
            </div>

            <div class="mb-4">
              <div class="text-body-2 text-grey-darken-3 mb-2">
                Зарплата
              </div>
              <v-text-field 
                v-model="form.salary"
                :error="!!error.salary"
                :error-messages="error.salary"
                color="primary"
                prefix="₽"
                suffix="в месяц"
                rounded="lg"
                type="number"
                bg-color="main"
                placeholder="100"
                variant="outlined"
                hide-details="auto"/>
            </div>

            <div class="mb-4">
              <div class="text-body-2 text-grey-darken-3 mb-2">
                Описание вакансии
              </div>
              <v-textarea 
                v-model="form.description"
                :error="!!error.description"
                :error-messages="error.description"
                color="primary"
                rounded="lg"
                bg-color="main"
                rows="4"
                placeholder="Требования, обязанности, условия..."
                variant="outlined"
                hide-details="auto"/>
            </div>
          </v-card-text>
          
          <v-divider/>
          <v-card-actions class="pa-4">
            <v-spacer/>
            <v-btn
              class="text-body-1"
              variant="text"
              @click="dialog = false">
              Отмена
            </v-btn>
            <v-btn
              @click="createVacancy"
              variant="flat"
              rounded="lg"
              color="primary"
              prepend-icon="mdi-check"
              class="text-body-1 px-6 ml-2">
              Создать вакансию
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

    </div>
</template>
<script>
export default {
    name: "vacancyAddCard",
    data: () => ({
      dialog: false,
      form: {
        title: '',
        description: '',
        salary: null,
      },
      error: {},
    }),
  methods: {
    initForm() {
      this.form = {
        title: '',
        description: '',
        salary: null,
      };
      this.error = {};
    },
    
    async createVacancy() {
      try {
        const response = await this.$api.post('/vacancy', {
          title: this.form.title,
          description: this.form.description,
          salary: this.form.salary
        });
        
        if (!response.ok) {
          this.error = {};
          if (response.data.errors && Array.isArray(response.data.errors)) {
            for (const err of response.data.errors) {
              this.error[err.field] = err.message;
            }
          }
          return;
        }
        this.$emit('createdVacancy', response.data);
        this.dialog = false;
      } catch (error) {
        console.error('Ошибка создания вакансии:', error);
      }
    }
  },
  watch: {
    dialog(val) {
      if (val) {
        this.initForm();
      }

    }
  }
}
</script>
<style scoped>

</style>