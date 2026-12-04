<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useContacts, sortByLastName } from '../stores/contacts'
import ContactAvatar from '../components/ContactAvatar.vue'

const { contacts } = useContacts()
const search = ref('')

const sorted = computed(() => sortByLastName(contacts.value))

const filtered = computed(() => {
  const term = search.value.trim().toLowerCase()
  if (!term) return sorted.value
  return sorted.value.filter((c) => {
    const first = c.firstName.toLowerCase()
    const last = c.lastName.toLowerCase()
    return (
      first.includes(term) ||
      last.includes(term) ||
      `${first} ${last}`.includes(term) ||
      `${last} ${first}`.includes(term)
    )
  })
})

// group by first letter of last name
const groups = computed(() => {
  const result = []
  for (const c of filtered.value) {
    const letter = (c.lastName[0] || '#').toUpperCase()
    const last = result[result.length - 1]
    if (last && last.letter === letter) {
      last.items.push(c)
    } else {
      result.push({ letter, items: [c] })
    }
  }
  return result
})
</script>

<template>
  <section>
    <div class="page-head">
      <h1>Contacts</h1>
      <p class="muted">{{ contacts.length }} {{ contacts.length === 1 ? 'contact' : 'contacts' }}</p>
    </div>

    <div class="search">
      <input
        v-model="search"
        type="search"
        placeholder="Search by first or last name"
        aria-label="Search contacts"
      />
    </div>

    <p v-if="contacts.length === 0" class="empty card">
      No contacts yet.
      <RouterLink :to="{ name: 'new' }">Add your first contact</RouterLink>
    </p>

    <p v-else-if="filtered.length === 0" class="empty card">
      No contacts match "{{ search }}".
    </p>

    <div v-for="group in groups" :key="group.letter" class="group">
      <h2 class="group-letter">{{ group.letter }}</h2>
      <ul class="contact-list card">
        <li v-for="c in group.items" :key="c.id">
          <RouterLink :to="{ name: 'contact', params: { id: c.id } }" class="contact-row">
            <ContactAvatar :contact="c" />
            <span class="contact-name">
              {{ c.firstName }} <strong>{{ c.lastName }}</strong>
            </span>
            <span class="contact-sub muted">{{ c.email }}</span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>
