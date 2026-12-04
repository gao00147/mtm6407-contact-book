<script setup>
import { computed } from 'vue'

const props = defineProps({
  contact: { type: Object, required: true },
  size: { type: String, default: 'md' }
})

const colors = ['#9aa89f', '#b8a090', '#a3a5b8', '#c2a8a3', '#a8b5a0', '#b5a8bd']

const initials = computed(() => {
  const f = props.contact.firstName?.[0] || ''
  const l = props.contact.lastName?.[0] || ''
  return (f + l).toUpperCase()
})

const color = computed(() => {
  const text = props.contact.firstName + props.contact.lastName
  let sum = 0
  for (const ch of text) sum += ch.charCodeAt(0)
  return colors[sum % colors.length]
})
</script>

<template>
  <span class="avatar" :class="'avatar-' + size" :style="{ backgroundColor: color }">
    {{ initials }}
  </span>
</template>
