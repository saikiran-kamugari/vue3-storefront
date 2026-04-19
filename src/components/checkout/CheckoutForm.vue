<script setup lang="ts">
import { reactive, computed } from 'vue'
import type { CheckoutForm, FormErrors } from '@/types'

const emit = defineEmits<{
  submit: [form: CheckoutForm]
}>()

const form = reactive<CheckoutForm>({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
  cardNumber: '',
  cardExpiry: '',
  cardCvc: '',
})

const errors = reactive<FormErrors>({})
const touched = reactive<Record<string, boolean>>({})

function validate(): boolean {
  const newErrors: FormErrors = {}

  if (!form.firstName.trim()) newErrors.firstName = 'First name is required'
  if (!form.lastName.trim()) newErrors.lastName = 'Last name is required'
  if (!form.email.trim()) {
    newErrors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    newErrors.email = 'Enter a valid email'
  }
  if (!form.phone.trim()) {
    newErrors.phone = 'Phone is required'
  } else if (!/^[\d\s\-+()]{7,}$/.test(form.phone)) {
    newErrors.phone = 'Enter a valid phone number'
  }
  if (!form.address.trim()) newErrors.address = 'Address is required'
  if (!form.city.trim()) newErrors.city = 'City is required'
  if (!form.state.trim()) newErrors.state = 'State is required'
  if (!form.zipCode.trim()) {
    newErrors.zipCode = 'ZIP code is required'
  } else if (!/^\d{5}(-\d{4})?$/.test(form.zipCode)) {
    newErrors.zipCode = 'Enter a valid ZIP code'
  }

  const cardClean = form.cardNumber.replace(/\s/g, '')
  if (!cardClean) {
    newErrors.cardNumber = 'Card number is required'
  } else if (!/^\d{13,19}$/.test(cardClean)) {
    newErrors.cardNumber = 'Enter a valid card number'
  }
  if (!form.cardExpiry.trim()) {
    newErrors.cardExpiry = 'Expiry is required'
  } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.cardExpiry)) {
    newErrors.cardExpiry = 'Use MM/YY format'
  }
  if (!form.cardCvc.trim()) {
    newErrors.cardCvc = 'CVC is required'
  } else if (!/^\d{3,4}$/.test(form.cardCvc)) {
    newErrors.cardCvc = 'Enter a valid CVC'
  }

  Object.keys(errors).forEach((k) => delete errors[k])
  Object.assign(errors, newErrors)

  return Object.keys(newErrors).length === 0
}

function handleBlur(field: string) {
  touched[field] = true
}

function handleSubmit() {
  // Mark all as touched
  Object.keys(form).forEach((k) => (touched[k] = true))
  if (validate()) {
    emit('submit', { ...form })
  }
}

const hasErrors = computed(() => Object.keys(errors).length > 0)

function formatCardNumber(e: Event) {
  const input = e.target as HTMLInputElement
  let value = input.value.replace(/\D/g, '')
  value = value.replace(/(\d{4})(?=\d)/g, '$1 ')
  form.cardNumber = value.substring(0, 19)
}

function formatExpiry(e: Event) {
  const input = e.target as HTMLInputElement
  let value = input.value.replace(/\D/g, '')
  if (value.length >= 2) {
    value = value.substring(0, 2) + '/' + value.substring(2)
  }
  form.cardExpiry = value.substring(0, 5)
}
</script>

<template>
  <div @submit.prevent="handleSubmit">
    <!-- Contact Info -->
    <div class="mb-8">
      <h3 class="font-display text-lg mb-4">Contact Information</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium mb-1.5">First Name</label>
          <input v-model="form.firstName" @blur="handleBlur('firstName')" class="input-field" :class="{ '!border-red-400 !ring-red-400/30': touched.firstName && errors.firstName }" placeholder="John" />
          <p v-if="touched.firstName && errors.firstName" class="text-red-500 text-xs mt-1">{{ errors.firstName }}</p>
        </div>
        <div>
          <label class="block text-sm font-medium mb-1.5">Last Name</label>
          <input v-model="form.lastName" @blur="handleBlur('lastName')" class="input-field" :class="{ '!border-red-400 !ring-red-400/30': touched.lastName && errors.lastName }" placeholder="Doe" />
          <p v-if="touched.lastName && errors.lastName" class="text-red-500 text-xs mt-1">{{ errors.lastName }}</p>
        </div>
        <div>
          <label class="block text-sm font-medium mb-1.5">Email</label>
          <input v-model="form.email" @blur="handleBlur('email')" type="email" class="input-field" :class="{ '!border-red-400 !ring-red-400/30': touched.email && errors.email }" placeholder="john@example.com" />
          <p v-if="touched.email && errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
        </div>
        <div>
          <label class="block text-sm font-medium mb-1.5">Phone</label>
          <input v-model="form.phone" @blur="handleBlur('phone')" type="tel" class="input-field" :class="{ '!border-red-400 !ring-red-400/30': touched.phone && errors.phone }" placeholder="(555) 123-4567" />
          <p v-if="touched.phone && errors.phone" class="text-red-500 text-xs mt-1">{{ errors.phone }}</p>
        </div>
      </div>
    </div>

    <!-- Shipping Address -->
    <div class="mb-8">
      <h3 class="font-display text-lg mb-4">Shipping Address</h3>
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1.5">Address</label>
          <input v-model="form.address" @blur="handleBlur('address')" class="input-field" :class="{ '!border-red-400 !ring-red-400/30': touched.address && errors.address }" placeholder="123 Main St, Apt 4" />
          <p v-if="touched.address && errors.address" class="text-red-500 text-xs mt-1">{{ errors.address }}</p>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium mb-1.5">City</label>
            <input v-model="form.city" @blur="handleBlur('city')" class="input-field" :class="{ '!border-red-400 !ring-red-400/30': touched.city && errors.city }" placeholder="New York" />
            <p v-if="touched.city && errors.city" class="text-red-500 text-xs mt-1">{{ errors.city }}</p>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1.5">State</label>
            <input v-model="form.state" @blur="handleBlur('state')" class="input-field" :class="{ '!border-red-400 !ring-red-400/30': touched.state && errors.state }" placeholder="NY" />
            <p v-if="touched.state && errors.state" class="text-red-500 text-xs mt-1">{{ errors.state }}</p>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1.5">ZIP Code</label>
            <input v-model="form.zipCode" @blur="handleBlur('zipCode')" class="input-field" :class="{ '!border-red-400 !ring-red-400/30': touched.zipCode && errors.zipCode }" placeholder="10001" />
            <p v-if="touched.zipCode && errors.zipCode" class="text-red-500 text-xs mt-1">{{ errors.zipCode }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Payment -->
    <div class="mb-8">
      <h3 class="font-display text-lg mb-4">Payment</h3>
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium mb-1.5">Card Number</label>
          <input :value="form.cardNumber" @input="formatCardNumber" @blur="handleBlur('cardNumber')" class="input-field font-mono" :class="{ '!border-red-400 !ring-red-400/30': touched.cardNumber && errors.cardNumber }" placeholder="4242 4242 4242 4242" maxlength="19" />
          <p v-if="touched.cardNumber && errors.cardNumber" class="text-red-500 text-xs mt-1">{{ errors.cardNumber }}</p>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium mb-1.5">Expiry</label>
            <input :value="form.cardExpiry" @input="formatExpiry" @blur="handleBlur('cardExpiry')" class="input-field font-mono" :class="{ '!border-red-400 !ring-red-400/30': touched.cardExpiry && errors.cardExpiry }" placeholder="MM/YY" maxlength="5" />
            <p v-if="touched.cardExpiry && errors.cardExpiry" class="text-red-500 text-xs mt-1">{{ errors.cardExpiry }}</p>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1.5">CVC</label>
            <input v-model="form.cardCvc" @blur="handleBlur('cardCvc')" class="input-field font-mono" :class="{ '!border-red-400 !ring-red-400/30': touched.cardCvc && errors.cardCvc }" placeholder="123" maxlength="4" />
            <p v-if="touched.cardCvc && errors.cardCvc" class="text-red-500 text-xs mt-1">{{ errors.cardCvc }}</p>
          </div>
        </div>
      </div>
    </div>

    <button @click="handleSubmit" class="btn-primary w-full">
      Place Order
    </button>
  </div>
</template>
