<template>
  <nav class="fixed top-0 left-0 w-full bg-white shadow-md z-50 border-b border-orange-100">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center h-20">
        <!-- Logo -->
        <div class="flex items-center">
          <router-link to="/" class="flex items-center">
            
              <img :src="logo" class=" h-20 " />
            
            
          </router-link>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center space-x-8">
          <!-- Categories Dropdown -->
          <div class="relative group" @mouseenter="openCat" @mouseleave="closeCat">
            <button
              class="flex items-center text-orange-900 hover:text-amber-700 font-medium transition-colors"
            >
              <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                ></path>
              </svg>
              Categories
              <svg class="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </button>

            <!-- Mega Menu -->
            <div
              v-show="isOpen"
              class="absolute left-0 mt-2 w-70 bg-white shadow-2xl rounded-xl overflow-hidden border border-orange-100"
              @mouseenter="cancelClose"
              @mouseleave="closeCat"
            >
              <div class="flex flex-col">
                <div v-for="cat in categories" :key="cat.id" class="group">
                  <router-link
                    :to="`/category/${cat.id}`"
                    class="flex items-center p-3 rounded-lg hover:bg-amber-50 transition-colors"
                  >
                    <div class="ml-3">
                      <div class="font-medium text-gray-900 group-hover:text-orange-700">
                        {{ cat.name }}
                      </div>
                    </div>
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Search Bar -->
        <div class="flex-1 mx-8 hidden md:flex max-w-2xl">
          <div class="relative w-full">
            <input
              type="text"
              placeholder="Search handmade products..."
              class="w-full h-12 pl-6 pr-4 rounded-full border border-orange-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none transition-colors"
              v-model="searchQuery"
              @keyup.enter="performSearch"
            />
            
            <button
              class="absolute right-2 top-1 bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-90 text-white h-10 w-10 rounded-full flex items-center justify-center transition-opacity"
              @click="performSearch()"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                ></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Action Icons -->
        <div class="flex items-center space-x-5">
          
            <button class="relative p-2 text-orange-900 hover:text-amber-700 transition-colors" @click="goToFav" >

              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                ></path>
              </svg>
              <span
              v-if="favCounts.value>0"
                class="absolute top-0 right-0 bg-amber-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                > {{favCounts}} </span
              >
              
            </button>

            <button
              @click="goToCart"
              class="relative p-2 text-orange-900 hover:text-amber-700 transition-colors"
            >
               
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                ></path>
              </svg>
              <span
               v-if="cartCount.value>0"
                class="absolute top-0 right-0 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                > {{cartCount}} </span
              >
            </button>
             <div class="relative group">
             <button
              class="p-2 text-orange-900 hover:text-amber-700 transition-colors flex items-center"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                ></path>
              </svg>
            </button>
            <div
              class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 z-50 border border-orange-100"
            >
              <template v-if="isAuthenticated">
                <router-link
                  to="/profile"
                  class="flex items-center px-4 py-2 text-gray-800 hover:bg-amber-50"
                >
                  
                  <span>My Profile</span>
                </router-link>
                <router-link to="/orders" class="block px-4 py-2 text-gray-800 hover:bg-amber-50"
                  >My Orders</router-link
                >
                <button
                  @click="logout"
                  class="w-full text-left px-4 py-2 text-gray-800 hover:bg-amber-50 flex items-center"
                >
                  <svg
                    class="w-5 h-5 mr-2 text-orange-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    ></path>
                  </svg>
                  Sign Out
                </button>
              </template>
              <template v-else>
                <router-link to="/login" class="block px-4 py-2 text-gray-800 hover:bg-amber-50"
                  >Sign In</router-link
                >
                <router-link to="/signup" class="block px-4 py-2 text-gray-800 hover:bg-amber-50"
                  >Create Account</router-link
                >
              </template>
            </div>
          </div>

          <!-- Mobile Menu Button -->
          <button
            @click="toggleMobileMenu"
            class="lg:hidden p-2 text-orange-900 hover:text-amber-700"
          >
            <svg
              v-if="!mobileMenuOpen"
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-show="mobileMenuOpen" class="lg:hidden bg-white border-t border-orange-100">
      <div class="container mx-auto px-4 py-3">
        <!-- Mobile Search -->
        <div class="relative mb-4">
          <input
            type="text"
            placeholder="Search handmade products..."
            class="w-full h-12 pl-10 pr-4 rounded-lg border border-orange-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none"
            v-model="searchQuery"
            @keyup.enter="performSearch"
          />
          <div class="absolute left-3 top-0 bottom-0 flex items-center">
            <svg
              class="w-5 h-5 text-orange-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
          </div>
        </div>

        <!-- Mobile Navigation -->
        <div class="space-y-2">
          <button
            @click="toggleMobileCategories"
            class="flex items-center justify-between w-full py-3 px-4 bg-amber-50 rounded-lg"
          >
            <span class="text-orange-900">Categories</span>
            <svg
              class="w-5 h-5 text-orange-600 transform transition-transform"
              :class="{ 'rotate-180': mobileCategoriesOpen }"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              ></path>
            </svg>
          </button>

          <div v-show="mobileCategoriesOpen" class="pl-4 space-y-2 bg-amber-50 rounded-lg py-2">
            <router-link
              v-for="cat in categories"
              :key="cat.id"
              :to="`/category/${cat.id}`"
              class="block py-2 px-4 rounded-lg hover:bg-orange-50"
            >
              {{ cat.name }}
            </router-link>
          </div>

          <div class="relative group">
           
            <div
              class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 z-50 border border-orange-100"
            >
              <template v-if="isAuthenticated">
                <router-link
                  to="/profile"
                  class="flex items-center px-4 py-2 text-gray-800 hover:bg-amber-50"
                >
                  <span>My Profile</span>
                </router-link>
                <router-link to="/orders" class="block px-4 py-2 text-gray-800 hover:bg-amber-50"
                  >My Orders</router-link
                >

                <button
                  @click="logout"
                  class="w-full text-left px-4 py-2 text-gray-800 hover:bg-amber-50 flex items-center"
                >
                  <svg
                    class="w-5 h-5 mr-2 text-orange-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    ></path>
                  </svg>
                  Sign Out
                </button>
              </template>
              <template v-else>
                <router-link to="/login" class="block px-4 py-2 text-gray-800 hover:bg-amber-50"
                  >Sign In</router-link
                >
                <router-link to="/signup" class="block px-4 py-2 text-gray-800 hover:bg-amber-50"
                  >Create Account</router-link
                >
                <router-link to="/favorites" class="block px-4 py-2 text-gray-800 hover:bg-amber-50"
                  >My Favorites</router-link
                >
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import axios from 'axios'
import { ref, computed, onMounted, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import logo from '../assets/images/logo.png'
import { useCartStore } from '../composobles/useCart.js'
import {useFavStore} from '../composobles/useFav.js'

const favStore = useFavStore()
const cartStore = useCartStore()
const cartCount = computed(() => cartStore.totalItems)
const favCounts= computed(() => favStore.favCount)
const router = useRouter()

const isAuthenticated = ref(false)
  
  watchEffect(() => {
  const token = localStorage.getItem('token')
  isAuthenticated.value = !!token
  })

const searchQuery = ref('')


const performSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({
      path: '/search',
      query: { q: searchQuery.value.trim() }
    })
    searchQuery.value=''
  }
}

// Logout function
function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  isAuthenticated.value = false
  router.push('/')
}

// Cart navigation
function goToCart() {
  router.push({ name: 'CartPage' })
}
function goToFav() {
  router.push('/favourite')
}
// Categories dropdown 
const isOpen = ref(false)
let closeTimeout = null

const openCat = () => {
  isOpen.value = true
  clearTimeout(closeTimeout)
}

const closeCat = () => {
  closeTimeout = setTimeout(() => {
    isOpen.value = false
  }, 200)
}

const cancelClose = () => {
  clearTimeout(closeTimeout)
}

// Mobile menu 
const mobileMenuOpen = ref(false)
const mobileCategoriesOpen = ref(false)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
  if (!mobileMenuOpen.value) {
    mobileCategoriesOpen.value = false
  }
}

const toggleMobileCategories = () => {
  mobileCategoriesOpen.value = !mobileCategoriesOpen.value
}

// Categories data
const loading = ref(true)
const categories = ref([])
onMounted(async () => {
  try {
    const { data } = await axios.get('http://localhost:3000/category')
    categories.value = data
  } catch (err) {
    console.error('Failed to load data:', err)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
nav {
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.05);
}

.router-link-active {
  color: #c2410c;
  font-weight: 600;
}

/* Smooth transitions for dropdown */
.group:hover .group-hover\:visible {
  visibility: visible;
  opacity: 1;
  transform: translateY(0);
}

.font-serif {
  font-family: 'Playfair Display', serif;
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.hover\:animate-pulse:hover {
  animation: pulse 1s ease-in-out infinite;
}
</style>
