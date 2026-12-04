<template>
  <select v-bind="$attrs" :value="modelValue" @change="emit('update:modelValue', $event.target.value)">
    <option value="">{{ placeholder || 'Select Region' }}</option>
    <option v-for="region in regions" :key="region[1]" :value="regionName ? region[0] : region[1]">{{ region[0] }}</option>
  </select>
</template>

<script setup>
import { allCountries } from 'country-region-data'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: String, default: '' },
  country: { type: String, default: '' },
  region: { type: String, default: '' },
  regionName: { type: Boolean, default: false },
  placeholder: { type: String, default: '' },
  usei18n: { type: [Boolean, String], default: false }
})

const emit = defineEmits(['update:modelValue'])

const regions = computed(() => {
  const match = allCountries.find(item => item[1] === props.country || item[0] === props.country)
  return match ? match[2] : []
})

watch(() => props.region, (value) => {
  if (value && value !== props.modelValue) emit('update:modelValue', value)
}, { immediate: true })
</script>
