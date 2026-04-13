<template>
<NavbarPage class="fixed top-0 left-0 w-full z-50 shadow-md backdrop-blur-sm bg-white/90" />
  <div class="min-h-screen bg-orange-50 py-8 px-4 sm:px-6">
    <!-- Header -->
    <div class="max-w-7xl mx-auto mb-12 text-center">
      <h1 class="text-4xl font-bold text-orange-900 mb-2">Your Favorites</h1>
      <p class="text-orange-700">
        <span v-if="favorites.length">{{ favorites.length }} cherished items</span>
        <span v-else>Your favorite collection is empty</span>
      </p>
    </div>

    <!-- Favorites Grid -->
    <div v-if="favorites.length" class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <!-- Favorite Item Card -->
        <div 
          v-for="item in favorites" 
          :key="item.id"
          class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
        >
          <div class="relative">
            <!-- Product Image -->
            <img 
              :src="item.main_image" 
              :alt="item.name" 
              class="w-full h-56 object-cover"
            />
            <!-- Remove Button -->
            <button 
              @click="removeFromFavorites(item.id)"
              class="absolute top-3 right-3 bg-white/80 hover:bg-white rounded-full p-2 transition-colors"
              aria-label="Remove from favorites"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-500" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>

          <!-- Product Info -->
          <div class="p-5">
            <h3 class="text-lg font-semibold text-orange-900 mb-1 line-clamp-1">{{ item.name }}</h3>
            <p class="text-orange-500 font-bold text-xl mb-3">${{ item.price }}</p>
            <!-- Action Buttons -->
            <div class="flex space-x-2">
              <div class="mt-4 mr-2 flex-2/3">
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
                    v-else
                    @click.stop="addToCart(item)"
                    class="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-medium rounded-lg hover:opacity-90 transition-opacity shadow-md flex items-center justify-center gap-2"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      ></path>
                    </svg>
                    <span>Add to Cart</span>
                  </button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="max-w-lg mx-auto text-center py-20">
      <div class="bg-orange-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </div>
      <h3 class="text-2xl font-bold text-orange-900 mb-3">No Favorites Yet</h3>
      <p class="text-orange-700 mb-6">
        Start adding items you love! Your favorites will appear here.
      </p>
      <button 
        class="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-6 rounded-lg shadow-md transition-colors duration-300"
        @click="$router.push('/')"
      >
        Browse Products
      </button>
    </div>
  </div>
  <FooterPage/>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import FooterPage from '../components/FooterPage.vue'
import NavbarPage from '../components/NavbarPage.vue'
import { useCartStore } from '../composobles/useCart.js'
const cartStore = useCartStore()
const { addToCart, increaseQuantity, decreaseQuantity, getQuantity } = cartStore


const favorites = ref([])


const loadFavorites = () => {
  const saved = localStorage.getItem('favouriteProd')
  favorites.value = saved ? JSON.parse(saved) : []
}


const removeFromFavorites = (id) => {
  favorites.value = favorites.value.filter(item => item.id !== id)
  localStorage.setItem('favouriteProd', JSON.stringify(favorites.value))
}





onMounted(() => {
  loadFavorites()
})
</script>

<style scoped>

.bg-orange-50 {
  background-color: #fff7ed;
}
.text-orange-900 {
  color: #7c2d12;
}
.bg-orange-100 {
  background-color: #ffedd5;
}
.text-orange-700 {
  color: #c2410c;
}
.bg-orange-500 {
  background-color: #f97316;
}
.hover\:bg-orange-600:hover {
  background-color: #ea580c;
}
</style>