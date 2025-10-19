<template>

  <v-container class="w-100 h-100">
    <top-card/>

    <div class="mt-10 d-flex align-center">
      <v-text-field
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          rounded="lg"
          color="primary"
          v-model="searchString"
          clearable
          @click:clear="fetchVacancy"
          placeholder="Название вакансии"
          bg-color="main"
          hide-details
          class="mr-5"/>
      <v-btn color="primary"
             rounded="lg"
             variant="flat"
             @click="fetchVacancy"
             class="text-body-1"
             size="large">
        Найти вакансию
      </v-btn>
    </div>


    <div class="mt-10" style="position: relative">
      <div class="font-weight-bold mb-2">
        Найдено: {{totalCount}} вакансий
      </div>
      <v-row >
        <v-col cols="8">
         <div v-if="!loading">
           <div>
             <template v-for="vacancy in vacancies" :key="vacancy.id">
               <vacancy-list-item :vacancy="vacancy" @currentVacancy="openCurrentVacancy"/>
             </template>
           </div>

           <div v-if="totalCount > 10">
             <v-pagination v-model="page" :length="pageCount" size="small"/>
           </div>
         </div>
          <div v-else class="w-100 h-100 d-flex align-center justify-center">
            <v-progress-circular color="primary" indeterminate size="60" width="10"/>
          </div>
        </v-col>
        <v-col>
        <div class="stickySort">
          <vacancy-sort-card v-model:enableSort="enableSort" @clearSort="clearSortingOptions"/>
          <vacancy-add-card title="Добавьте больше вакансий" @createdVacancy="fetchVacancy"/>
        </div>
        </v-col>
      </v-row>
    </div>

   <vacancy-detail-dialog :dialogVacancy="dialogVacancy"
                          @closedDialog="closeVacancyDialog"
                          :currentId="currentVacancyId"/>

  </v-container>
</template>

<script setup>
import VacancyListItem from "~/components/vacancy/vacancyListItem.vue";
import TopCard from "~/components/common/topCard.vue";
import VacancySortCard from "~/components/vacancy/vacancySortCard.vue";
import VacancyAddCard from "~/components/vacancy/vacancyAddCard.vue";

const { $api } = useNuxtApp();

//data
const vacancies = ref([]);
const enableSort = ref({
  sort_by: null,
  sort_order: null,
});
const loading = ref(false);
const pageCount = ref(1);
const totalCount = ref(0);
const page = ref(1);
const perPage = ref(10);
const searchString = ref(null);
const currentVacancyId = ref(null);
const dialogVacancy = ref(false);

//методы
const fetchVacancy = async () => {
  loading.value = true;
  
  try {
    const response = await $api.get('/vacancy', {
      search: searchString.value,
      perPage: perPage.value,
      page: page.value,
      sort_by: enableSort.value.sort_by,
      sort_order: enableSort.value.sort_order,
    });
    
    if (response.success) {
      vacancies.value = response.data.vacancies;
      totalCount.value = response.data.pagination.total_count;
      pageCount.value = response.data.pagination.page_count;
    }
  } catch (err) {
    console.error('Ошибка получения списка:', err);
  } finally {
    loading.value = false;
  }
};

// Очистка сортировки
const clearSortingOptions = () => {
  enableSort.value = {
    sort_by: null,
    sort_order: null,
  };
};

// Открытие диалога вакансии
const openCurrentVacancy = (id) => {
  currentVacancyId.value = id;
  dialogVacancy.value = true;
};

// Закрытие диалога
const closeVacancyDialog = () => {
  currentVacancyId.value = null;
  dialogVacancy.value = false;
};

// Вотчеры
watch(enableSort, (val) => {
  if ((val.sort_by && val.sort_order) || (!val.sort_by && !val.sort_order)) {
    fetchVacancy();
  }
}, { deep: true });

watch(page, () => {
  fetchVacancy();
});

onMounted(() => {
  fetchVacancy();
});
</script>

<style scoped>
.stickySort{
  position: sticky !important;
  top: 80px;
}
</style>