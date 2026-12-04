<template>
    <img 
        loading="lazy"
        :onerror="'this.src = ' + '\'' + imagePath + '\'' + ';'"
        :src="imagePath.replace('//images.ctfassets.net/','https://s3.us-gov-west-1.amazonaws.com/assets.diu.mil/')"
        :alt="imageTitle" />
</template>

<script setup>
defineProps(['imagePath', 'imageTitle'])
</script>