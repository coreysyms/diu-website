<template>
  <div class="default">
    <a href="#maincontent" class="accessibility-helper" tabindex="1" aria-label="Skip to main content">Skip to main content</a>
    <BaseNav />
    <slot />
    <BaseFooter />
  </div>
</template>

<style scoped>
.accessibility-helper {
    position: absolute;
    left: -9999px;
    background-color: yellow;
    border: solid 2px black;
    color: black;
    padding: 10px;
    z-index: 1000000;
    opacity: 0;
}

.accessibility-helper:focus {
    left: 0px;
    opacity: 1;
}
</style>
