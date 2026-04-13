<template>
  <div class="min-h-screen bg-orange-50">
    <UserNavbar class="fixed top-0 left-0 w-full z-20 shadow-md" />
    
    <div class="max-w-4xl mx-auto px-4 pt-28 pb-12">
      <!-- Back Button -->
      <button 
        @click="$router.back()"
        class="flex items-center text-orange-600 hover:text-orange-800 transition-colors mb-8"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
        </svg>
        Back to Orders
      </button>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-20">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 mb-4"></div>
        <p class="text-orange-800">Loading your order details...</p>
      </div>

      <!-- Order Not Found -->
      <div v-else-if="!order" class="text-center py-20">
        <div class="inline-block p-6 bg-orange-100 rounded-full mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 class="text-2xl font-bold text-gray-800 mb-3">Order Not Found</h3>
        <p class="text-gray-600 mb-6">We couldn't locate this order in our system.</p>
        <router-link 
          to="/orders" 
          class="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
        >
          View Your Orders
        </router-link>
      </div>

      <!-- Order Content -->
      <div v-else class="space-y-8">
        <!-- Order Header -->
        <div class="bg-white rounded-xl shadow-sm p-6 border border-orange-100">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 class="text-2xl font-bold text-gray-800">Order #{{order.order.id}}</h1>
              <p class="text-gray-600">Placed on {{formatDate(order.order.created_at)}}</p>
            </div>
            <div class="flex items-center gap-3">
              <span class="px-3 py-1 rounded-full text-sm font-medium" 
                :class="statusClasses[order.order.status] || 'bg-gray-100 text-gray-800'">
                {{ formatStatus(order.order.status) }}
              </span>
              <button 
                @click="printOrder"
                class="p-2 text-orange-600 hover:text-orange-800 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Order Progress -->
          <div class="mb-6">
            <div class="relative pt-6">
              <div class="absolute top-8 left-0 right-0 h-1 bg-gray-200">
                <div 
                  class="h-full bg-orange-500 transition-all duration-1000 ease-out" 
                  :style="{ width: progressWidth }"
                ></div>
              </div>
              <div class="flex justify-between">
                <div v-for="(step, index) in orderSteps" :key="index" class="relative z-10">
                  <div 
                    class="w-8 h-8 rounded-full flex items-center justify-center transition-all"
                    :class="step.active ? 'bg-orange-500 text-white' : 'bg-white border-2 border-gray-300 text-gray-400'"
                  >
                    <svg v-if="step.completed" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                    </svg>
                    <span v-else>{{ index + 1 }}</span>
                  </div>
                  <p class="text-xs mt-2 text-center" :class="step.active ? 'text-orange-600 font-medium' : 'text-gray-500'">
                    {{ step.label }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Order Summary -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 class="font-semibold text-gray-800 mb-3">Shipping Address</h3>
              <div class="bg-orange-50 rounded-lg p-4 border border-orange-100">
                <p class="text-gray-700">{{ order.order.address }}</p>
              </div>
            </div>
            <div>
              <h3 class="font-semibold text-gray-800 mb-3">Payment Method</h3>
              <div class="bg-orange-50 rounded-lg p-4 border border-orange-100">
                <div class="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <span class="capitalize">{{ order.order.payment_type }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Items -->
        <div class="bg-white rounded-xl shadow-sm p-6 border border-orange-100">
          <h3 class="font-semibold text-gray-800 mb-6">Order Items ({{ order.items.length }})</h3>
          
          <div class="divide-y divide-orange-100">
            <div v-for="item in order.items" :key="item.product_id" class="py-4">
              <div class="flex items-start gap-4">
                <div class="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden border border-orange-100">
                  <img 
                    :src="item.main_image || 'https://via.placeholder.com/100'" 
                    :alt="item.name"
                    class="w-full h-full object-cover"
                  >
                </div>
                <div class="flex-1">
                  <h4 class="font-medium text-gray-800">{{ item.name }}</h4>
                  <p class="text-sm text-gray-500 mb-1"> Code : {{ item.product_id }}</p>
                  <p class="text-sm text-gray-500"> Total count: {{ item.count }}</p>
                </div>
                <div class="text-right">
                  <p class="font-medium text-orange-600">{{ (item.price * item.count) }}TMT</p>
                  <p class="text-sm text-gray-500">{{ item.price }} TMT each</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Totals -->
        <div class="bg-white rounded-xl shadow-sm p-6 border border-orange-100">
          <h3 class="font-semibold text-gray-800 mb-6">Order Summary</h3>
          
          <div class="space-y-3">
            
            
            
            <div class="flex justify-between pt-4 border-t border-orange-100">
              <span class="font-bold text-gray-800">Total</span>
              <span class="font-bold text-orange-600">{{ order.order.total_price }}TMT</span>
            </div>
          </div>
        </div>

        <!-- Customer Support -->
        <div class="bg-white rounded-xl shadow-sm p-6 border border-orange-100">
          <h3 class="font-semibold text-gray-800 mb-4">Need Help?</h3>
          <div class="bg-orange-50 rounded-lg p-4 border border-orange-100">
            <div class="flex items-start">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <div>
                <p class="text-orange-800 mb-2">Our customer service team is ready to assist you with any questions about your order.</p>
                <div class="flex items-center text-sm text-orange-700">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  01 02 03
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <FooterPage/>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import UserNavbar from '../components/NavbarPage.vue'
import FooterPage from '../components/FooterPage.vue'

const route = useRoute()
const orderId = route.params.id
const order = ref(null)
const loading = ref(true)

const statusClasses = {
  'pending': 'bg-yellow-100 text-yellow-800',
  'processing': 'bg-blue-100 text-blue-800',
  'shipped': 'bg-indigo-100 text-indigo-800',
  'delivered': 'bg-green-100 text-green-800',
  'cancelled': 'bg-red-100 text-red-800'
}

const orderSteps = computed(() => {
  if (!order.value) return []
  
  const status = order.value.order.status
  const steps = [
    { label: 'Order Placed', completed: true, active: false },
    { label: 'Pending', completed: false, active: false },
    { label: 'Shipped', completed: false, active: false },
    { label: 'Delivered', completed: false, active: false }
  ]

  if (status === 'pending') {
    steps[1].active = true
  } else if (status === 'shipped') {
    steps[1].completed = true
    steps[2].active = true
  } else if (status === 'delivered') {
    steps[1].completed = true
    steps[2].completed = true
    steps[3].active = true
  } else {
    steps[0].active = true
  }

  return steps
})

const progressWidth = computed(() => {
  if (!order.value) return '0%'
  
  const status = order.value.order.status
  if (status === 'processing') return '33%'
  if (status === 'shipped') return '66%'
  if (status === 'delivered') return '100%'
  return '0%'
})

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }
  return new Date(dateString).toLocaleDateString(undefined, options)
}

function formatStatus(status) {
  return status.charAt(0).toUpperCase() + status.slice(1)
}

function printOrder() {
  window.print()
}

async function fetchOrder() {
  try {
    const token = localStorage.getItem('token')
    const res = await axios.get(
      `http://localhost:3000/orders/${orderId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    )
    order.value = res.data
  } catch {
    alert('Could not fetch order details')
  } finally {
    loading.value = false
  }
}

onMounted(fetchOrder)
</script>

<style scoped>
@media print {
  .no-print {
    display: none;
  }
}

/* Animation for the progress bar */
@keyframes progress {
  from { width: 0; }
  to { width: v-bind(progressWidth); }
}

.bg-orange-50 {
  background-color: #fff7ed;
}
.bg-orange-100 {
  background-color: #ffedd5;
}
.border-orange-100 {
  border-color: #ffedd5;
}
</style>