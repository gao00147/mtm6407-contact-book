<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useContacts } from '../stores/contacts'
import ContactForm from '../components/ContactForm.vue'

const route = useRoute()
const router = useRouter()
const { getContact, updateContact } = useContacts()

const contact = computed(() => getContact(route.params.id))

function onSubmit(data) {
  updateContact(contact.value.id, data)
  router.push({ name: 'contact', params: { id: contact.value.id } })
}
</script>

<template>
  <section v-if="contact">
    <div class="page-head">
      <h1>Edit Contact</h1>
      <p class="muted">{{ contact.firstName }} {{ contact.lastName }}</p>
    </div>
    <ContactForm :key="contact.id" :initial="contact" submit-label="Save Changes" @submit="onSubmit" />
  </section>

  <section v-else class="card empty">
    <p>This contact doesn't exist or was deleted.</p>
    <RouterLink to="/" class="btn btn-primary">Back to contacts</RouterLink>
  </section>
</template>
