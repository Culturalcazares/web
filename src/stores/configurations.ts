import { ref, type Ref } from 'vue'
import { defineStore } from 'pinia'

export const useConfigurationsStore = defineStore('configurations', () => {
  const cowdfounding: Ref<boolean> = ref(false)

  function load() {
    cowdfounding.value = false

    fetch('/data.json')
      .then((res) => res.json())
      .then((data) => data.cowdfounding)
      .then((cowdfoundingData: boolean) => {
        cowdfounding.value = cowdfoundingData === true
      })
      .catch((err) => console.log(err))
  }

  return {
    cowdfounding,
    load,
  }
})
