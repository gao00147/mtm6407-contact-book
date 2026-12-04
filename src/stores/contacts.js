import { ref } from 'vue'

const STORAGE_KEY = 'contact-book-contacts'

const sampleContacts = [
  {
    id: 'c1',
    firstName: 'Maya',
    lastName: 'Thompson',
    email: 'maya.thompson@example.com',
    phone: '613-555-0142',
    company: 'Northline Studio',
    address: '42 Elgin St, Ottawa, ON',
    birthday: '1994-04-18',
    notes: 'Met at the design meetup.'
  },
  {
    id: 'c2',
    firstName: 'Lucas',
    lastName: 'Bernard',
    email: 'lucas.bernard@example.com',
    phone: '613-555-0187',
    company: 'Maple Code Inc.',
    address: '15 Rideau St, Ottawa, ON',
    birthday: '',
    notes: ''
  },
  {
    id: 'c3',
    firstName: 'Priya',
    lastName: 'Anand',
    email: 'priya.anand@example.com',
    phone: '343-555-0119',
    company: '',
    address: '',
    birthday: '1998-11-02',
    notes: 'Classmate from IMD.'
  },
  {
    id: 'c4',
    firstName: 'Daniel',
    lastName: 'Kim',
    email: 'daniel.kim@example.com',
    phone: '613-555-0163',
    company: 'Capital Print Co.',
    address: '',
    birthday: '',
    notes: ''
  },
  {
    id: 'c5',
    firstName: 'Sophie',
    lastName: 'Laurent',
    email: 'sophie.laurent@example.com',
    phone: '',
    company: '',
    address: 'Gatineau, QC',
    birthday: '',
    notes: ''
  }
]

function load() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch (err) {
    console.error('Could not read contacts from local storage', err)
  }
  return sampleContacts
}

const contacts = ref(load())
save()

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts.value))
}

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

function clean(data) {
  return {
    firstName: (data.firstName || '').trim(),
    lastName: (data.lastName || '').trim(),
    email: (data.email || '').trim(),
    phone: (data.phone || '').trim(),
    company: (data.company || '').trim(),
    address: (data.address || '').trim(),
    birthday: data.birthday || '',
    notes: (data.notes || '').trim()
  }
}

export function sortByLastName(list) {
  return [...list].sort((a, b) => {
    const byLast = a.lastName.localeCompare(b.lastName, undefined, { sensitivity: 'base' })
    if (byLast !== 0) return byLast
    return a.firstName.localeCompare(b.firstName, undefined, { sensitivity: 'base' })
  })
}

export function useContacts() {
  function getContact(id) {
    return contacts.value.find((c) => c.id === id)
  }

  function addContact(data) {
    const contact = { id: makeId(), ...clean(data) }
    contacts.value.push(contact)
    save()
    return contact
  }

  function updateContact(id, data) {
    const index = contacts.value.findIndex((c) => c.id === id)
    if (index === -1) return null
    contacts.value[index] = { id, ...clean(data) }
    save()
    return contacts.value[index]
  }

  function deleteContact(id) {
    contacts.value = contacts.value.filter((c) => c.id !== id)
    save()
  }

  return { contacts, getContact, addContact, updateContact, deleteContact }
}
