<script setup>
import PhaserGame from './PhaserGame.vue';

</script>

<template>
    <PhaserGame ref="phaserRef" @current-active-scene="currentScene" />
</template>
