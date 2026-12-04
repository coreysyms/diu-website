<template>
    <section class="aoiCta comChallenge blue">
      <div class="row">
        <h3>{{ fields.title }}</h3>
        <div class="text">
            <p v-if="fields.message" v-html="openAOIs(fields.message)"></p>
            <p v-if="fields.target" class="target">
                <nuxt-link :to="'/'+ fields.target.fields.slug" class="button white">{{ fields.actionText }}</nuxt-link>
            </p>
        </div>
      </div>
    </section>
</template>

<script setup>
const props = defineProps(['fields', 'aois'])

function openAOIs(message) {
    message = message.replace('[x', '<strong>' + props.aois.length)
    message = message.replace(']', '</strong>')
    return message
}
</script>