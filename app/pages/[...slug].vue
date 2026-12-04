<template>
  <main :class="pageData.fields.classes">
    <template v-if="pageData.fields.header">
    <BaseHeader :fields="pageData.fields.header.fields" v-bind:key="pageData.fields.header.sys.id" />
    </template>

    <div id="maincontent"></div>
    <template v-if="pageData.fields.sections">
    <BaseSection v-for="section in publishedSections" v-bind:key="section.sys.id" :fields="section.fields" :typename="section.sys.contentType.sys.id" :aois="aois" />
    </template>

  </main>
</template>

<script setup>
definePageMeta({ layout: 'default' })

const site = useSiteData()
const pageData = computed(() => site.page.value)
const aois = computed(() => site.aois.value || [])

const publishedSections = computed(() => {
  return (pageData.value?.fields?.sections || []).filter(function (s) {
    return s.fields
  })
})

usePageSeo()
</script>