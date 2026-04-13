<template>
  <div class="min-h-screen bg-orange-50">
    <UserNavbar class="fixed top-0 left-0 w-full z-20 shadow-md" />
    
    <div class="max-w-7xl mx-auto p-6 pt-28 space-y-8">
      <div class="flex items-center gap-3 mb-8">
        <h1 class="text-3xl font-bold text-gray-900 font-serif">Your Shopping Cart</h1>
        <div class="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
          {{ totalItems }}
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="totalItems === 0" class="text-center py-20">
        <div class="inline-block p-6 bg-orange-100 rounded-full mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-20 w-20 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <p class="mb-6 text-xl text-gray-600">Your cart feels a little light...</p>
        <router-link to="/search" class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium rounded-lg shadow-md hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:-translate-y-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          Continue Shopping
        </router-link>
      </div>

      <!-- Cart Content -->
      <div v-else class="flex flex-col lg:flex-row gap-8">
        <!-- Items List -->
        <div class="flex-1 space-y-6">
          <div
            v-for="item in cartItems"
            :key="item.id"
            class="bg-white rounded-xl shadow-sm p-4 flex flex-col sm:flex-row items-center gap-4 border border-orange-100 transition-all duration-300 hover:shadow-md">
            
            <div class="relative">
              <img
                :src="item.image"
                alt=""
                class="w-32 h-32 object-cover rounded-lg border border-orange-100"
              />
              <div class="absolute -top-2 -right-2 bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                {{ item.quantity }}
              </div>
            </div>

            <div class="flex-1 space-y-2">
              <div class="flex justify-between">
                <h2 class="text-xl font-semibold text-gray-800">{{ item.name }}</h2>
                <p class="text-orange-600 font-bold text-lg">${{ totalPrice }}</p>
              </div>
              
              <p class="text-gray-600 text-sm line-clamp-2">{{ item.description }}</p>

              <!-- Quantity Controls -->
              <div class="flex items-center space-x-2 mt-3">
               <div
                    v-if="getQuantity(item.id) > 0"
                    class="flex items-center justify-between w-full"
                  >
                    <button
                      @click.stop="decreaseQuantity(item)"
                      class="flex-1 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-medium rounded-l-lg hover:opacity-90 transition-opacity shadow-md"
                    >
                      -
                    </button>
                    <span class="flex-1 text-center py-2 bg-orange-100 text-orange-800 font-bold">
                      {{ getQuantity(item.id) }}
                    </span>
                    <button
                      @click.stop="increaseQuantity(item)"
                      class="flex-1 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-medium rounded-r-lg hover:opacity-90 transition-opacity shadow-md"
                    >
                      +
                    </button>
                  </div>
                
                <button
                  @click="removeItem(item.id)"
                  class="ml-4 text-red-400 hover:text-red-600 transition flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <aside class="w-full lg:w-96 bg-white rounded-xl shadow-sm p-6 flex flex-col space-y-6 border border-orange-100">
          <h3 class="text-2xl font-semibold text-gray-800 border-b pb-3 border-orange-100">Order Summary</h3>

          <div class="bg-orange-50 rounded-lg p-4 border border-orange-100 mt-2">
            <div class="flex">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500 mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <p class="text-orange-700 text-sm">
                <span class="font-medium">Handmade Guarantee:</span> 
                Each item is uniquely crafted with care.
              </p>
            </div>
          </div>

          <button
            @click="placeOrder"
            class="mt-4 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium rounded-lg shadow-md hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            Place Order
          </button>
          
          <router-link to="/products" class="text-center text-orange-600 hover:text-orange-800 transition font-medium flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Continue Shopping
          </router-link>
        </aside>
      </div>
    </div>
    
    <!-- Wave Divider -->
    <div class="relative -mb-1 mt-12">
      <svg viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg" class="fill-orange-50">
        <path d="M0 0v46.29c47.79 22.2 103.59 32.17 158 28 70.36-5.37 136.33-33.31 206.8-37.5 73.84-4.36 147.54 16.88 218.2 35.26 69.27 18 138.3 24.88 209.4 13.08 36.15-6 69.85-17.84 104.45-29.34C989.49 25 1113-14.29 1200 52.47V0z" opacity=".25" />
        <path d="M0 0v15.81c13 21.11 27.64 41.05 47.69 56.24C99.41 111.27 165 111 224.58 91.58c31.15-10.15 60.09-26.07 89.67-39.8 40.92-19 84.73-46 130.83-49.67 36.26-2.85 70.9 9.42 98.6 31.56 31.77 25.39 62.32 62 103.63 73 40.44 10.79 81.35-6.69 119.13-24.28s75.16-39 116.92-43.05c59.73-5.85 113.28 22.88 168.9 38.84 30.2 8.66 59 6.17 87.09-7.5 22.43-10.89 48-26.93 60.65-49.24V0z" opacity=".5" />
        <path d="M0 0v5.63C149.93 59 314.09 71.32 475.83 42.57c43-7.64 84.23-20.12 127.61-26.46 59-8.63 112.48 12.24 165.56 35.4C827.93 77.22 886 95.24 951.2 90c86.53-7 172.46-45.71 248.8-84.81V0z" />
      </svg>
    </div>
    
  </div>
  <FooterPage/>
</template>

<script setup>
import { useRouter } from 'vue-router'
import UserNavbar from '../components/NavbarPage.vue'
import {useCartStore} from '../composobles/useCart.js'
import FooterPage from '../components/FooterPage.vue'


const  cartStore = useCartStore()
const { increaseQuantity, decreaseQuantity, getQuantity, removeItem, cartItems, totalItems, totalPrice } = cartStore
const router = useRouter()

function placeOrder() {
  router.push({
    name: 'OrderPage',
    query: { cart: encodeURIComponent(JSON.stringify(cartItems.value)) }
  })
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>