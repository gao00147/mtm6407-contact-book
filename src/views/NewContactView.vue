<script setup>
import { useRouter } from 'vue-router'
import { useContacts } from '../stores/contacts'
import ContactForm from '../components/ContactForm.vue'

const router = useRouter()
const { addContact } = useContacts()

function onSubmit(data) {
  const contact = addContact(data)
  router.push({ name: 'contact', params: { id: contact.id } })
}
</script>

<template>
  <section>
    <div class="page-head">
      <h1>New Contact</h1>
    </div>
    <ContactForm submit-label="Add Contact" @submit="onSubmit" />
  </section>
</template>
