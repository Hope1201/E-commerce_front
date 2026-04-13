<template>
<NavbarPage class="fixed top-0 left-0 w-full z-50 shadow-md backdrop-blur-sm bg-white/90" />
  <div class="min-h-screen bg-gradient-to-b from-orange-50 to-white">
    <div class="max-w-4xl mx-auto p-4 sm:p-6">
      <!-- Header -->
      <header class="mb-10">
        <h1 class="text-3xl font-bold text-orange-900">My Profile</h1>
        <p class="text-orange-700">Manage your account settings</p>
      </header>

      <!-- Main Card -->
      <div v-if="profile" class="bg-white rounded-2xl shadow-lg overflow-hidden">
        <!-- Profile Header -->
        <div class="bg-gradient-to-r from-orange-100 to-orange-50 p-6 sm:p-8 flex flex-col sm:flex-row items-center">
          
          <div class="text-center sm:text-left">
            <h2 class="text-2xl font-bold text-orange-900">{{ profile.username }}</h2>
            <p class="text-orange-700 mt-1">{{ profile.email }}</p>
            <div class="mt-4 flex space-x-3 justify-center sm:justify-start">
              <button class="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition duration-200">
                Edit Profile
              </button>
              
            </div>
          </div>
        </div>

        <!-- Stats Section -->
        

        <!-- Details Section -->
        <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 class="text-xl font-semibold text-orange-900 mb-4">Personal Information</h3>
            <div class="space-y-4">
              <div>
                <p class="text-orange-700 font-medium">Full Name</p>
                <p class="text-orange-900">{{ profile.username }}</p>
              </div>
              <div>
                <p class="text-orange-700 font-medium">Email Address</p>
                <p class="text-orange-900">{{ profile.email }}</p>
              </div>
              
              <div>
                <p class="text-orange-700 font-medium">Member Since</p>
                <p class="text-orange-900">{{ formatDate(profile.created_at) }}</p>
              </div>
            </div>
          </div>

          <div>
            

            <h3 class="text-xl font-semibold text-orange-900 mt-8 mb-4">Account Security</h3>
            <div class="space-y-3">
              <div class="flex items-center">
                <div class="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                <span class="text-orange-800">Email verified</span>
              </div>
              <div class="flex items-center">
                <div class="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                <span class="text-orange-800">Two-factor authentication inactive</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-else class="text-center py-20">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 mb-4"></div>
        <p class="text-orange-700">Loading profile...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref, onMounted } from 'vue'
import NavbarPage from '../components/NavbarPage.vue'

const profile = ref([])
const loading = ref(true)


const fetchProfile = async () => {
  try {
    const token = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    const user = storedUser ? JSON.parse(storedUser) : null
    const userId= user?.id
  if (!token) {
    alert('Please log in to continue.')
    return
  }
    const response = await axios.get(`http://localhost:3000/profile/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
    })
    profile.value = response.data
  } catch (error) {
    console.error('Error fetching profile:', error)
    // Handle error state here
  }finally {
    loading.value = false
  }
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


onMounted(fetchProfile)
</script>

<style scoped>
/* Custom smooth shadow */
.shadow-lg {
  box-shadow: 0 10px 25px -5px rgba(254, 215, 170, 0.4);
}

/* Smooth transitions */
button, .stats-card {
  transition: all 0.3s ease;
}

/* Loading spinner animation */
@keyframes spin {
  to { transform: rotate(360deg); }
}
.animate-spin {
  animation: spin 1s linear infinite;
}
</style>