<template>
  <div class="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50 pb-12">
    <UserNavbar class="fixed top-0 left-0 w-full z-20 shadow-md" />

    <div class="max-w-4xl mx-auto pt-24 px-4">
      <!-- Header Section -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 font-serif">Your Order History</h1>
        <p class="text-lg text-gray-600 mt-3">Review your past purchases and order status</p>
      </div>

      <!-- Stats Summary -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div class="bg-white rounded-xl shadow-md p-5 border border-orange-100">
          <div class="flex items-center">
            <div class="bg-orange-100 rounded-lg p-3 mr-4">
              <svg
                class="w-6 h-6 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                ></path>
              </svg>
            </div>
            <div>
              <p class="text-sm text-gray-500">Total Orders</p>
              <p class="text-2xl font-bold text-gray-900">{{ orders.length }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-md p-5 border border-orange-100">
          <div class="flex items-center">
            <div class="bg-orange-100 rounded-lg p-3 mr-4">
              <svg
                class="w-6 h-6 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
            </div>
            <div>
              <p class="text-sm text-gray-500">Completed</p>
              <p class="text-2xl font-bold text-gray-900">{{ completedOrders }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-md p-5 border border-orange-100">
          <div class="flex items-center">
            <div class="bg-orange-100 rounded-lg p-3 mr-4">
              <svg
                class="w-6 h-6 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
            </div>
            <div>
              <p class="text-sm text-gray-500">In Progress</p>
              <p class="text-2xl font-bold text-gray-900">{{ inProgressOrders }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Filter Tabs -->
      <div class="flex flex-wrap gap-2 mb-6">
        <button
          v-for="(tab, index) in tabs"
          :key="index"
          @click="activeTab = tab.value"
          :class="{
            'bg-orange-600 text-white': activeTab === tab.value,
            'bg-white text-gray-700 hover:bg-orange-50': activeTab !== tab.value,
          }"
          class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-20">
        <div
          class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500"
        ></div>
        <p class="mt-4 text-gray-600">Loading your orders...</p>
      </div>

      <!-- Empty State -->
      <div
        v-else-if="filteredOrders.length === 0"
        class="text-center py-16 bg-white rounded-2xl shadow-sm"
      >
        <div class="mb-6">
          <div
            class="bg-orange-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4"
          >
            <svg
              class="w-10 h-10 text-orange-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              ></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-900 mb-2">No orders found</h3>
          <p class="text-gray-600 max-w-md mx-auto">
            You haven't placed any orders yet. Start shopping to see your order history here.
          </p>
        </div>
        <router-link
          to="/products"
          class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-medium rounded-lg hover:opacity-90 transition-opacity"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            ></path>
          </svg>
          Browse Products
        </router-link>
      </div>

      <!-- Orders List -->
      <div v-else class="space-y-6">
        <div
          v-for="order in filteredOrders"
          :key="order.id"
          class="bg-white rounded-2xl shadow-md overflow-hidden border border-orange-100 hover:shadow-lg transition-all"
        >
          <div class="p-6">
            <div class="flex flex-wrap justify-between items-start gap-4 mb-4">
              <div>
                <h3 class="text-lg font-bold text-gray-900">Order #{{ order.id }}</h3>
                <p class="text-sm text-gray-500 mt-1">{{ formatDate(order.created_at) }}</p>
              </div>

              <div class="flex flex-col items-end">
                <span
                  :class="statusClass(order.status)"
                  class="px-3 py-1 rounded-full text-sm font-medium"
                >
                  {{ order.status }}
                </span>
                <p class="text-xl font-bold text-orange-700 mt-2">${{ order.total_price }}</p>
              </div>
            </div>

            <!-- Order Items Preview -->
            <div class="flex items-center -space-x-3 mb-6">
              <div   class="relative">
                <div class="bg-orange-100 rounded-lg w-16 h-16 flex items-center justify-center">
                  <div class="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8"></div>
                </div>
                <div
                  class="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center"
                >
                  <span class="text-white text-xs font-bold">+{{ order.total_quantity }}</span>
                </div>
              </div>
            </div>

            <!-- Order Actions -->
            <div
              class="flex flex-wrap gap-3 justify-between items-center pt-4 border-t border-orange-100"
            >
              <div>
                <p class="text-sm text-gray-600">{{ order.total_quantity }} item{{ order.total_quantity > 1 ? 's' : '' }}</p>
              </div>
              <div class="flex gap-2">
                <button
                  @click.stop="goDetail(order.id)"
                  class="px-4 py-2 bg-white border border-orange-300 text-orange-700 rounded-lg hover:bg-orange-50 transition-colors text-sm font-medium"
                >
                  View Details
                </button>
                <button
                  v-if="order.status === 'Delivered'"
                  class="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg hover:opacity-90 transition-opacity text-sm font-medium"
                >
                  Buy Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <FooterPage />
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import UserNavbar from '../components/NavbarPage.vue'
import FooterPage from '../components/FooterPage.vue'

const router = useRouter()
const orders = ref([])
const loading = ref(true)
const activeTab = ref('all')

const tabs = ref([
  { label: 'All Orders', value: 'all' },
  { label: 'Completed', value: 'Delivered' },
  { label: 'Processing', value: 'Processing' },
  { label: 'Shipped', value: 'Shipped' },
  { label: 'Cancelled', value: 'Cancelled' },
])

// Mock order items for preview

onMounted(async () => {
  try {
    const token = localStorage.getItem('token')
    const { data } = await axios.get('http://localhost:3000/orders', {
      headers: { Authorization: `Bearer ${token}` },
    })
    orders.value = data
  } catch (err) {
    console.error('Error loading orders:', err)
  } finally {
    loading.value = false
  }
})

function goDetail(id) {
  router.push({ name: 'OrderDetail', params: { id } })
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function statusClass(status) {
  switch (status) {
    case 'Delivered':
      return 'bg-green-100 text-green-800'
    case 'Processing':
      return 'bg-yellow-100 text-yellow-800'
    case 'Shipped':
      return 'bg-blue-100 text-blue-800'
    case 'Cancelled':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

// Computed properties
const filteredOrders = computed(() => {
  if (activeTab.value === 'all') return orders.value
  return orders.value.filter((order) => order.status === activeTab.value)
})

const completedOrders = computed(() => {
  return orders.value.filter((order) => order.status === 'Delivered').length
})

const inProgressOrders = computed(() => {
  return orders.value.filter((order) => order.status === 'Processing' || order.status === 'Shipped')
    .length
})
</script>

<style scoped>
.font-serif {
  font-family: 'Playfair Display', serif;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}
</style>
