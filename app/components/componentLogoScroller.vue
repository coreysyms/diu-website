<template>
    <section class="component logo-scroller">
        <div class="row">
            <BaseRichText v-if="fields.leadText" classes="richtext lead" :content="fields.leadText"></BaseRichText>
        </div>
        <div id="logos-container">
            <div class="logos">
                <div v-for="logo in logos" v-bind:key="logo.sys.id" class="logo">
                    <img v-if="logo.fields.logo" :src="logo.fields.logo.fields.file.url + '?w=200&h=200'" :alt="logo.fields.logo.fields.title" loading="lazy" />
                </div>
            </div>
            <div class="logos">
                <div v-for="logo in logos" v-bind:key="'x2'+logo.sys.id" class="logo">
                    <img v-if="logo.fields.logo" :src="logo.fields.logo.fields.file.url + '?w=200&h=200'" :alt="logo.fields.logo.fields.title" loading="lazy" />
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
defineProps(['fields'])

const logos = ref(null)

let animationRequest = null

onMounted(async () => {
    const res = await $fetch('/api/contentful/entries', {
        method: 'POST',
        body: {
            preview: false,
            query: {
                content_type: 'company',
                include: '3',
                'fields.group': 'portfolio',
                limit: (typeof window !== 'undefined' && window.innerWidth <= 400 ? '15' : '100')
            }
        }
    })
    logos.value = res.items

    nextTick(() => {

            let x = 0;
            const el = document.getElementById('logos-container');
            const canvas_container = (window.innerWidth * 1.5) - 24;
            const scroll_speed = 0.3;

            const performAnimation = () => {
                animationRequest = requestAnimationFrame(performAnimation)
                
                x = (x <  -canvas_container) ? 0 : x - scroll_speed;
                el.style.transform = `translateX(${x}px)`;

            }

            animationRequest = requestAnimationFrame(performAnimation)
        })
})

onBeforeUnmount(() => {
    if (animationRequest) cancelAnimationFrame(animationRequest)
})
</script>