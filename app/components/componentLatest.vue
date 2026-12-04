<template>
    <section class="component latest">
      <div class="row">
        <BaseRichText v-if="fields.leadText" classes="richtext" :content="fields.leadText"></BaseRichText>
        <div class="latest-items">
            <div v-for="item in latestItems" v-bind:key="item.sys.id" class="teaser latest">

                <a v-if="item.fields.externalLink" :href="item.fields.externalLink" target="_blank" rel="noreferrer">
                    <div v-if="item.fields.ctaImage" class="image" :style="{ backgroundImage: `url('${item.fields.ctaImage.fields.file.url}')` }" role="img" :aria-label="item.fields.ctaImage.fields.title"></div>
                    <div class="text">
                        <h6 class="eyebrow">{{ item.fields.category }} | {{ formatTimeDate(item.fields.publishDate) }}</h6>
                        <h6>{{ (item.fields.cta ? item.fields.cta : item.fields.title) }}</h6>
                        <p v-if="item.fields.source"> {{ item.fields.source.fields.companyName }}</p>
                    </div>
                </a>
  
                <nuxt-link v-else :to="'/latest/' + item.fields.slug">
                    <div v-if="item.fields.ctaImage" class="image" :style="{ backgroundImage: `url('${item.fields.ctaImage.fields.file.url}')` }"></div>
                    <div class="text">
                        <h6 class="eyebrow">{{ item.fields.category }} | {{ formatTimeDate(item.fields.publishDate) }}</h6>
                        <h6>{{ (item.fields.cta ? item.fields.cta : item.fields.title) }}</h6>
                    </div>
                </nuxt-link>

            </div>
        </div>
      </div>
    </section>
</template>

<script setup>
defineProps(['fields'])

const latestItems = ref(null)

function formatTimeDate(date) {
    var fd = new Date(date)
    var monthArray = ["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"]
    return fd.getDate() + ' ' + monthArray[fd.getMonth()] + ' ' + fd.getFullYear()
}

onMounted(async () => {
    const res = await $fetch('/api/contentful/entries', {
        method: 'POST',
        body: {
            preview: false,
            query: { content_type: 'latest', include: '3', order: '-fields.publishDate', limit: '3' }
        }
    })
    latestItems.value = res.items
})
</script>