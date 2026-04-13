<template>
  <div class="min-h-screen bg-gradient-to-b from-orange-50 to-orange-100">
    <UserNavbar class="fixed top-0 left-0 w-full z-20 shadow-md" />
    
    <div class="max-w-5xl mx-auto px-4 py-28">
      <div class="text-center mb-10">
        <h1 class="text-4xl font-serif font-bold text-gray-800 mb-3">
          Complete Your Order
        </h1>
        <div class="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
        <p class="text-gray-600 mt-4 max-w-2xl mx-auto">
          Almost there! Just fill in your details to complete your purchase of these handcrafted treasures.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Order Form -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div class="bg-gradient-to-r from-orange-500 to-orange-600 p-5 text-white">
              <h2 class="text-xl font-semibold flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Personal Information
              </h2>
            </div>
            
            <form @submit.prevent="submitOrder" class="p-6 space-y-6">
              <div class="space-y-4">
                <div>
                  <label class="block text-gray-700 font-medium mb-2" for="name">
                    Full Name
                  </label>
                  <div class="relative">
                    <input
                      id="name"
                      v-model="form.name"
                      type="text"
                      required
                      class="w-full px-4 py-3 pl-11 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition"
                      placeholder="Your full name"
                    />
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500 absolute left-3 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>

                <div>
                  <label class="block text-gray-700 font-medium mb-2" for="phone">
                    Phone Number
                  </label>
                  <div class="relative">
                    <input
                      id="phone"
                      v-model="form.phone"
                      type="tel"
                      required
                      class="w-full px-4 py-3 pl-11 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition"
                      placeholder="Your phone number"
                    />
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500 absolute left-3 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                </div>

                <div>
                  <label class="block text-gray-700 font-medium mb-2" for="address">
                    Delivery Address
                  </label>
                  <div class="relative">
                    <textarea
                      id="address"
                      v-model="form.address"
                      rows="3"
                      required
                      class="w-full px-4 py-3 pl-11 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition resize-none"
                      placeholder="Your complete address"
                    ></textarea>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500 absolute left-3 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                </div>

                <div>
                  <label class="block text-gray-700 font-medium mb-2" for="note">
                    Special Instructions (optional)
                  </label>
                  <div class="relative">
                    <textarea
                      id="note"
                      v-model="form.note"
                      rows="2"
                      class="w-full px-4 py-3 pl-11 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition resize-none"
                      placeholder="Any special delivery instructions?"
                    ></textarea>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500 absolute left-3 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                </div>

                <div>
                  <label class="block text-gray-700 font-medium mb-2" for="payment">
                    Payment Method
                  </label>
                  <div class="relative">
                    <select
                      id="payment"
                      v-model="form.payment"
                      class="w-full px-4 py-3 pl-11 border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition appearance-none"
                    >
                      <option value="cash">Cash on Delivery</option>
                      <option value="card">Credit / Debit Card</option>
                    </select>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500 absolute left-3 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    
                  </div>
                </div>
              </div>

              <button
                type="submit"
                class="mt-4 w-full py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium rounded-lg shadow-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                Complete Purchase
              </button>
            </form>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div class="bg-gradient-to-r from-orange-500 to-orange-600 p-5 text-white">
              <h2 class="text-xl font-semibold flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Order Summary
              </h2>
            </div>
            
            <div class="p-6">
              <div class="space-y-4 mb-6">
                <div v-for="item in cartItems" :key="item.id" class="flex items-center py-3">
                  <div class="relative mr-4">
                    <img :src="item.image" alt="" class="w-16 h-16 object-cover rounded-lg border border-orange-100" />
                    <span class="absolute -top-2 -right-2 bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      {{ item.quantity }}
                    </span>
                  </div>
                  <div class="flex-1">
                    <h3 class="font-medium text-gray-800 truncate">{{ item.name }}</h3>
                    <p class="text-orange-600 font-semibold">${{ (item.price * item.quantity) }}</p>
                  </div>
                </div>
              </div>

              <div class="space-y-3 mb-6">
                
                <div class="flex justify-between pt-4 border-t border-orange-100">
                  <span class="text-lg font-bold text-gray-800">Total</span>
                  <span class="text-xl font-bold text-orange-600">${{ totalPrice }}</span>
                </div>
              </div>

              <div class="bg-orange-50 rounded-xl p-4 border border-orange-100">
                <div class="flex">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <p class="text-orange-700 text-sm">
                    <span class="font-medium">Handmade Guarantee:</span> 
                    Each item is uniquely crafted with care. Slight variations may occur, making your piece truly one-of-a-kind.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Wave Divider -->
    <div class="relative -mb-1 mt-16">
      <svg viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg" class="fill-orange-100">
        <path d="M0 0v46.29c47.79 22.2 103.59 32.17 158 28 70.36-5.37 136.33-33.31 206.8-37.5 73.84-4.36 147.54 16.88 218.2 35.26 69.27 18 138.3 24.88 209.4 13.08 36.15-6 69.85-17.84 104.45-29.34C989.49 25 1113-14.29 1200 52.47V0z" opacity=".25" />
        <path d="M0 0v15.81c13 21.11 27.64 41.05 47.69 56.24C99.41 111.27 165 111 224.58 91.58c31.15-10.15 60.09-26.07 89.67-39.8 40.92-19 84.73-46 130.83-49.67 36.26-2.85 70.9 9.42 98.6 31.56 31.77 25.39 62.32 62 103.63 73 40.44 10.79 81.35-6.69 119.13-24.28s75.16-39 116.92-43.05c59.73-5.85 113.28 22.88 168.9 38.84 30.2 8.66 59 6.17 87.09-7.5 22.43-10.89 48-26.93 60.65-49.24V0z" opacity=".5" />
        <path d="M0 0v5.63C149.93 59 314.09 71.32 475.83 42.57c43-7.64 84.23-20.12 127.61-26.46 59-8.63 112.48 12.24 165.56 35.4C827.93 77.22 886 95.24 951.2 90c86.53-7 172.46-45.71 248.8-84.81V0z" />
      </svg>
    </div>
    
    <!-- Footer -->
    
  </div>
  <FooterPage/>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import UserNavbar from '../components/NavbarPage.vue'
import FooterPage from '../components/FooterPage.vue'
import {useCartStore} from '../composobles/useCart.js'

const cartStore = useCartStore()
const {cartItems, totalPrice, clearCart} = cartStore


const router = useRouter()

const form = ref({ 
  name: '', 
  phone: '', 
  address: '', 
  note: '', 
  payment: 'cash' 
})


// onMounted(() => {
//   const raw = route.query.cart
//   if (raw) {
//     cartItems.value = JSON.parse(decodeURIComponent(raw))
//     cartItems.value.forEach(i => { 
//       if (!i.quantity) i.quantity = 1 
//     })
//   }
// })

const submitOrder = async () => {
  const token = localStorage.getItem('token')
  if (!token) {
    alert('Please log in to continue.')
    return
  }

  try {
    await axios.post(
      'http://localhost:3000/orders',
      {
        items: cartItems.value,
        user_name: form.value.name,
        phone_number: form.value.phone,
        address: form.value.address,
        note: form.value.note,
        total_quantity: cartItems.value.reduce((sum, i) => sum + i.quantity, 0),
        payment_type: form.value.payment
      },
      { headers: { Authorization: `Bearer ${token}` } }
    )
    clearCart()
    router.push({ name: 'Orders' })
  } catch (err) {
    console.error('Order submission failed:', err)
    alert('Failed to place order. Please try again.')
  }
}
</script>

<style scoped>
/* Custom styling for select dropdown */
select {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23ea580c' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 0.75rem center;
  background-repeat: no-repeat;
  background-size: 1.5em 1.5em;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
</style>