<template>
    <header :class="buildClass" :data-openaois="aois.length">
      <div class="row max-6">
        <div v-if="fields.image" class="image">
          <BaseImage :imagePath="fields.image.fields.file.url" :imageTitle="fields.image.fields.title"></BaseImage>
        </div>

        <div class="caption" v-if="fields.banner === true && fields.image && fields.image.fields.description">{{ fields.image.fields.description }}</div>

        <div class="text">
          <div class="heading">
            <p v-if="fields.eyebrowHeading" class="eyebrow">{{ fields.eyebrowHeading }}</p>
            <h1>{{ fields.title }}</h1>
          </div>
          <BaseRichText v-if="fields.leadText" classes="richtext lead" :content="fields.leadText"></BaseRichText>
        </div>
      </div>
    </header>
</template>

<script setup>
const props = defineProps(['fields'])
const site = useSiteData()
const aois = computed(() => site.aois.value || [])

const buildClass = computed(() => {
  const imager = props.fields.image ? 'blue has-image' : 'blue'
  const bannerr = props.fields.banner === true ? ' banner' : ''
  return imager + bannerr
})

onMounted(() => {
  const headerCTA = document.querySelector('.openaois-message')
  if (headerCTA) {
    let text = headerCTA.innerText.replace('[x', aois.value.length).replace(']', '')
    if (aois.value.length === 1) text = text.replace('Solicitations', 'Solicitation')
    headerCTA.innerText = text
    document.querySelector('.richtext.lead')?.setAttribute('data-openaois', aois.value.length)
  }

  nextTick(() => {
    setTimeout(function () {
      document.getElementsByTagName('header')[0]?.classList.add('loaded')
    }, 250)
  })
})

onBeforeUnmount(() => {
  document.getElementsByTagName('header')[0]?.classList.remove('loaded')
})
</script>
