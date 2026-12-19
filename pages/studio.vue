<template>
  <StageRoot scene="studio">
    <StudioExperience />
  </StageRoot>
</template>

<script setup lang="ts">
import StageRoot from '~/components/stage/StageRoot.vue'
import StudioExperience from '~/components/studio/StudioExperience.vue'

definePageMeta({ pageTransition: false })
useSeoMeta({
  title: 'Mobile Studio | Ronjie Diafante Man-on',
  description: 'Open an app on an interactive phone and try a short demo of Money Manager or DinkBoard.'
})
</script>
