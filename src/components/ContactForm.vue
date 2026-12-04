<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  initial: { type: Object, default: () => ({}) },
  submitLabel: { type: String, default: 'Save' }
})

const emit = defineEmits(['submit'])
const router = useRouter()

const form = reactive({
  firstName: props.initial.firstName || '',
  lastName: props.initial.lastName || '',
  email: props.initial.email || '',
  phone: props.initial.phone || '',
  company: props.initial.company || '',
  address: props.initial.address || '',
  birthday: props.initial.birthday || '',
  notes: props.initial.notes || ''
})

const errors = reactive({ firstName: '', lastName: '', email: '' })

function validate() {
  errors.firstName = form.firstName.trim() ? '' : 'First name is required.'
  errors.lastName = form.lastName.trim() ? '' : 'Last name is required.'
  if (!form.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email.'
  } else {
    errors.email = ''
  }
  return !errors.firstName && !errors.lastName && !errors.email
}

function onSubmit() {
  if (!validate()) return
  emit('submit', { ...form })
}
</script>

<template>
  <form class="card form" novalidate @submit.prevent="onSubmit">
    <div class="form-row">
      <div class="field">
        <label for="firstName">First name <span class="req">*</span></label>
        <input id="firstName" v-model="form.firstName" type="text" autocomplete="given-name" />
        <p v-if="errors.firstName" class="error">{{ errors.firstName }}</p>
      </div>
      <div class="field">
        <label for="lastName">Last name <span class="req">*</span></label>
        <input id="lastName" v-model="form.lastName" type="text" autocomplete="family-name" />
        <p v-if="errors.lastName" class="error">{{ errors.lastName }}</p>
      </div>
    </div>

    <div class="form-row">
      <div class="field">
        <label for="email">Email <span class="req">*</span></label>
        <input id="email" v-model="form.email" type="email" autocomplete="email" />
        <p v-if="errors.email" class="error">{{ errors.email }}</p>
      </div>
      <div class="field">
        <label for="phone">Phone</label>
        <input id="phone" v-model="form.phone" type="tel" autocomplete="tel" />
      </div>
    </div>

    <div class="form-row">
      <div class="field">
        <label for="company">Company</label>
        <input id="company" v-model="form.company" type="text" />
      </div>
      <div class="field">
        <label for="birthday">Birthday</label>
        <input id="birthday" v-model="form.birthday" type="date" />
      </div>
    </div>

    <div class="field">
      <label for="address">Address</label>
      <input id="address" v-model="form.address" type="text" autocomplete="street-address" />
    </div>

    <div class="field">
      <label for="notes">Notes</label>
      <textarea id="notes" v-model="form.notes" rows="4"></textarea>
    </div>

    <div class="form-actions">
      <button type="button" class="btn btn-ghost" @click="router.back()">Cancel</button>
      <button type="submit" class="btn btn-primary">{{ submitLabel }}</button>
    </div>
  </form>
</template>
