<template>
  <select v-bind="$attrs" :value="modelValue" @change="emit('update:modelValue', $event.target.value)">
    <option value="">Select Country</option>
    <option v-for="country in countries" :key="country[1]" :value="country[1]">{{ country[0] }}</option>
  </select>
</template>

<script setup>
import { allCountries } from 'country-region-data'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: String, default: '' },
  country: { type: String, default: '' },
  topCountry: { type: String, default: '' },
  usei18n: { type: [Boolean, String], default: false }
})

const emit = defineEmits(['update:modelValue'])

const countries = computed(() => {
  const list = allCountries.slice()
  if (!props.topCountry) return list
  const index = list.findIndex(item => item[1] === props.topCountry)
  if (index > 0) {
    const [item] = list.splice(index, 1)
    list.unshift(item)
  }
  return list
})

watch(() => props.country, (value) => {
  if (value && value !== props.modelValue) emit('update:modelValue', value)
}, { immediate: true })
</script>
