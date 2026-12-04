<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useContacts } from '../stores/contacts'
import ContactAvatar from '../components/ContactAvatar.vue'

const route = useRoute()
const router = useRouter()
const { getContact, deleteContact } = useContacts()

const contact = computed(() => getContact(route.params.id))

const birthdayText = computed(() => {
  if (!contact.value?.birthday) return ''
  const [y, m, d] = contact.value.birthday.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

function onDelete() {
  const name = `${contact.value.firstName} ${contact.value.lastName}`
  if (!confirm(`Delete ${name}? This can't be undone.`)) return
  deleteContact(contact.value.id)
  router.push({ name: 'home' })
}
</script>

<template>
  <section v-if="contact">
    <RouterLink to="/" class="back-link">&larr; All contacts</RouterLink>

    <div class="card detail">
      <div class="detail-head">
        <ContactAvatar :contact="contact" size="lg" />
        <div>
          <h1>{{ contact.firstName }} {{ contact.lastName }}</h1>
          <p v-if="contact.company" class="muted">{{ contact.company }}</p>
        </div>
      </div>

      <dl class="detail-list">
        <div>
          <dt>Email</dt>
          <dd><a :href="'mailto:' + contact.email">{{ contact.email }}</a></dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>
            <a v-if="contact.phone" :href="'tel:' + contact.phone">{{ contact.phone }}</a>
            <span v-else class="muted">Not added</span>
          </dd>
        </div>
        <div>
          <dt>Company</dt>
          <dd>{{ contact.company || '' }}<span v-if="!contact.company" class="muted">Not added</span></dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>{{ contact.address || '' }}<span v-if="!contact.address" class="muted">Not added</span></dd>
        </div>
        <div>
          <dt>Birthday</dt>
          <dd>{{ birthdayText }}<span v-if="!birthdayText" class="muted">Not added</span></dd>
        </div>
        <div>
          <dt>Notes</dt>
          <dd class="notes">{{ contact.notes || '' }}<span v-if="!contact.notes" class="muted">No notes</span></dd>
        </div>
      </dl>

      <div class="form-actions">
        <button type="button" class="btn btn-danger" @click="onDelete">Delete</button>
        <RouterLink :to="{ name: 'edit', params: { id: contact.id } }" class="btn btn-primary">
          Edit
        </RouterLink>
      </div>
    </div>
  </section>

  <section v-else class="card empty">
    <p>This contact doesn't exist or was deleted.</p>
    <RouterLink to="/" class="btn btn-primary">Back to contacts</RouterLink>
  </section>
</template>
