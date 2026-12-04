<template>
    <section :class="fields.classes">
      <div v-if="fields.jumpAnchor" :id="fields.jumpAnchor" class="jumpAnchor"></div>
      <div class="row">
        <h6 v-if="fields.eyebrowHeading" class="eyebrow">{{ fields.eyebrowHeading }}</h6>
        <BaseRichText v-if="fields.body" classes="richtext" :content="fields.body"></BaseRichText>
      </div>
    </section>
</template>

<script setup>
defineProps(['fields'])
</script>