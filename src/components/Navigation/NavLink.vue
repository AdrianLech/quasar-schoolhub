<template>
  <q-item clickable tag="a" :to="props.link">
    <q-item-section v-if="props.icon" avatar>
      <q-icon color="white" :name="props.icon" />
    </q-item-section>

    <q-item-section>
      <q-item-label class="text-white">{{ props.title }}</q-item-label>
      <q-item-label class="text-white" caption>{{ props.caption }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true,
  },

  caption: {
    type: String,
    default: '',
  },

  link: {
    type: String,
    default: '#',
  },

  icon: {
    type: String,
    default: '',
  },
})
</script>

<style lang="scss" scoped>
.q-item {
  opacity: 0.65;
  &.q-router-link--exact-active {
    opacity: 1;
  }
}
</style>