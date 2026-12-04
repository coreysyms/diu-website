<template>
    <section class="component our-team">
      <div class="row">
        <BaseRichText v-if="fields.leadText" classes="richtext" :content="fields.leadText"></BaseRichText>
        <div class="team-people">
            <div v-for="person in people" v-bind:key="person.sys.id" class="teaser person">
                <nuxt-link :to="'/team/' + person.fields.slug">
                    <div class="image" :style="{ backgroundImage: `url('${person.fields.headshot.fields.file.url}')` }" role="img" :aria-label="person.fields.fullName"></div>
                    <div class="text">
                        <h6>{{ person.fields.fullName }}</h6>
                        <p>{{ person.fields.titleRank }}</p>
                        <p>{{ person.fields.office }}</p>
                    </div>
                </nuxt-link>
            </div>
        </div>
      </div>
    </section>
</template>

<script setup>
defineProps(['fields'])

const people = ref(null)

onMounted(async () => {
    const res = await $fetch('/api/contentful/entries', {
        method: 'POST',
        body: {
            preview: false,
            query: { content_type: 'person', include: '3', 'fields.group': 'Team' }
        }
    })
    people.value = res.items
})
</script>