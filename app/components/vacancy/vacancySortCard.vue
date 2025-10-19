
<template>
  <div class="bg-main pa-5 rounded-lg border">
      <div class="font-weight-bold text-h6 d-flex align-center">
        <v-icon color="primary" class="mr-2" icon="mdi-sort"/> Сортировка
      </div>

    <div class="mb-4">
      <div class="mb-2 text-body-2 text-grey">
        Сортировать по
      </div>
      <v-select
          variant="outlined"
          placeholder="Выберите поле"
          density="compact"
          :items="sortBy"
          v-model="enableSort.sort_by"
          hide-details
          rounded="lg"
          color="primary"
          clearable
          bg-color="main">
        <template v-slot:item="{ props, item }">
          <v-list-item v-bind="props">
            <template v-slot:prepend>
              <v-icon :icon="item.raw.icon" size="small"/>
            </template>
          </v-list-item>
        </template>
      </v-select>
    </div>

    <div class="mb-5">
      <div class="mb-2 text-body-2 text-grey">
        Направление
      </div>
      <v-select
          variant="outlined"
          placeholder="Выберите направление"
          density="compact"
          :items="sortingOptions"
          v-model="enableSort.sort_order"
          hide-details
          clearable
          rounded="lg"
          color="primary"
          bg-color="main">
        <template v-slot:item="{ props, item }">
          <v-list-item v-bind="props">
            <template v-slot:prepend>
              <v-icon :icon="item.raw.icon" size="small"/>
            </template>
          </v-list-item>
        </template>
      </v-select>
    </div>

    <v-divider class="mb-4"/>
    <v-btn 
      block 
      rounded="lg"
      color="primary"
      class="text-body-1"
      @click="clearSortingOptions"
      :disabled="disabledSortBtn"
      variant="flat"
      prepend-icon="mdi-refresh">
      Сбросить сортировку
    </v-btn>
  </div>
</template>

<script>
export default {
  name: "vacancySortCard",
  props: ['enableSort'],
  data() {
    return {
      sortBy: [
        { title: 'Зарплата', value: 'salary', icon: 'mdi-cash' },
        { title: 'Дата создания', value: 'created_at', icon: 'mdi-calendar' },
      ],
      sortingOptions: [
        { title: 'По возрастанию', value: 'asc', icon: 'mdi-arrow-up' },
        { title: 'По убыванию', value: 'desc', icon: 'mdi-arrow-down' },
      ]
    }
  },
  methods :{
    clearSortingOptions () {
      this.$emit('clearSort', true)
    }
  },
  computed:{
    disabledSortBtn() {
      return !(this.enableSort.sort_by || this.enableSort.sort_order);
    }
  }
}
</script>

<style scoped>

</style>