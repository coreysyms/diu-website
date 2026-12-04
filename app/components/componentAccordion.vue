<template>
    <section class="accordion">
        <div class="row">
            <h4 v-if="fields.accordionHeading">{{ fields.accordionHeading }}</h4>
        </div>
        <div class="row">
            <div class="tabs">
                <div class="tab" v-for="item in fields.items" v-bind:key="item.sys.id">
                    <input type="checkbox" :id="item.sys.id">
                    <label class="tab-label" :for="item.sys.id">{{ item.fields.title }}</label>
                    <div class="tab-content">
                        <BaseRichText classes="richtext" :content="item.fields.content" />
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
defineProps(['fields'])
</script>