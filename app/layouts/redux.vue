<template>
  <div class="redux">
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

.redux nav,
.redux nav :deep(ul li ul li) { background-color: var(--black); }
.redux nav.blue :deep(ul li),
.redux nav.blue :deep(ul li a),
.redux nav :deep(ul li),
.redux nav :deep(ul li a) {
  color: var(--white);
}

.redux nav :deep(ul li.aoi-nav-button) {
  background-color: var(--blue);
}
.redux nav :deep(ul li.aoi-nav-button a) {
  color: var(--white);
}
.redux nav :deep(.aoi-nav-button::after) {
  outline-color: var(--blue);
  border-radius: 1px;
}
</style>
