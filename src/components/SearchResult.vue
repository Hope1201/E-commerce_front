<template>
  <NavbarPage />
  <div class="min-h-screen bg-gradient-to-b from-orange-50 to-white">
    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="mt-8 max-w-3xl mx-auto">
            <div class="mt-6  flex flex-wrap gap-4 justify-center">
              <!-- Category Filter -->
              <div class="flex items-center">
                <label class="mr-2 text-orange-800 font-medium">Category:</label>
                <select
                  v-model="selectedCategory"
                  class="h-8 px-3 rounded-full border border-orange-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none transition-colors"
                >
                  <option value="">All Categories</option>
                  <option v-for="category in categories" :key="category.id" :value="category.name" >
                    {{ category.name }}
                  </option>
                </select>
              </div>

              <!-- Sort Filter -->
              <div class="flex items-center">
                <label class="mr-2 text-orange-800 font-medium">Sort by:</label>
                <select
                  v-model="selectedSort"
                  class="h-8 px-3 rounded-full border border-orange-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none transition-colors"
                >
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Results Section -->
      <section class="bg-white rounded-3xl shadow-xl overflow-hidden border border-orange-100">
        <div class="p-8">
          <div class="max-w-7xl mx-auto px-4 bg-gradient-to-b from-orange-50 to-white sm:px-6 lg:px-8 py-12">
            <!-- Loading State -->
            <div
              v-if="loading"
              class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              <div
                v-for="i in 12"
                :key="i"
                class="bg-white rounded-2xl shadow-lg overflow-hidden border border-orange-100"
              >
                <div class="animate-pulse">
                  <div class="h-56 bg-orange-100"></div>
                  <div class="p-5">
                    <div class="h-6 bg-orange-100 rounded w-3/4 mb-4"></div>
                    <div class="h-4 bg-orange-100 rounded w-1/4 mb-4"></div>
                    <div class="h-4 bg-orange-100 rounded w-full mb-2"></div>
                    <div class="h-4 bg-orange-100 rounded w-5/6 mb-6"></div>
                    <div class="flex justify-between">
                      <div class="h-6 bg-orange-100 rounded w-16"></div>
                      <div class="h-6 bg-orange-100 rounded w-20"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Empty State -->
            <div
              v-else-if="products.length === 0"
              class="text-center py-16 bg-white rounded-2xl shadow-sm border border-orange-100"
            >
              <div
                class="mx-auto w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mb-6"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-12 w-12 text-orange-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="1.5"
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 class="text-2xl font-semibold text-orange-700 mb-2">No products found</h3>
              <p class="text-orange-600 max-w-md mx-auto">
                We couldn't find any products matching your search criteria. Try different keywords
                or filters.
              </p>
              <button
                @click="resetFilters"
                class="mt-6 px-6 py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white font-medium rounded-lg transition-all hover:from-orange-500 hover:to-orange-600 shadow-md hover:shadow-lg"
              >
                Reset Filters
              </button>
            </div>

            <!-- Results Grid -->
            <transition-group
              v-else
              name="list"
              tag="div"
              class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              <div
            v-for="product in products"
            :key="product.id"
            class="bg-white rounded-[10px] shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-orange-100"
            @click="goToDetail(product.id)"
          >
            <div class="relative h-56 overflow-hidden group">
              <img
                :src="product.main_image || '/placeholder-image.jpg'"
                :alt="product.name"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-orange-700/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5"
              >
                <button
                  class="w-full py-3 bg-white text-orange-700 font-medium rounded-lg transition-all hover:bg-orange-50 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 duration-300"
                  @click="goToDetail(product.id)"
                >
                  Quick View
                </button>
              </div>
            </div>
            <div class="p-5 pt-0">
              <div class="flex flex-col justify-between items-start">
                <h3 class="text-lg font-bold text-gray-800 line-clamp-1">{{ product.name }}</h3>
                <p class="text-gray-800 font-[500] text-xl mt-2">{{ product.price }} TMT </p>
                <p class="text-gray-600 text-sm line-clamp-2">{{ product.description }}</p>
              </div>

              <div class="flex justify-between items-center">
                <div class="mt-4 mr-2 flex-2/3">
                  <div
                    v-if="getQuantity(product.id) > 0"
                    class="flex items-center justify-between w-full"
                  >
                    <button
                      @click.stop="decreaseQuantity(product)"
                      class="flex-1 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-medium rounded-l-lg hover:opacity-90 transition-opacity shadow-md"
                    >
                      -
                    </button>
                    <span class="flex-1 text-center py-2 bg-orange-100 text-orange-800 font-bold">
                      {{ getQuantity(product.id) }}
                    </span>
                    <button
                      @click.stop="increaseQuantity(product)"
                      class="flex-1 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-medium rounded-r-lg hover:opacity-90 transition-opacity shadow-md"
                    >
                      +
                    </button>
                  </div>

                  <button
                    v-else
                    @click.stop="addToCart(product)"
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

                <button
                  @click.stop="toggleFavourite(product)"
                  class="mt-4 text-orange-500 border p-2 hover:bg-orange-50 rounded-lg transition-colors"
                  :class="{ 'text-orange-500': isFavourite(product.id) }"
                >
                  <Heart v-if="isFavourite(product.id)" fill="orange" :size="20" color="orange" />
                  <svg
                    v-else
                    stroke="currentColor"
                    fill="currentColor"
                    stroke-width="0"
                    viewBox="0 0 24 24"
                    class="h-5 w-5 rounded-md text-heading transform duration-300 hover:scale-110 outline-none active:scale-95 hover:text-orange-400"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path fill="none" d="M0 0h24v24H0V0z"></path>
                    <path
                      d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
            </transition-group>

            <!-- Pagination -->
            <div
              v-if="totalPages > 1"
              class="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6"
            >
              <div class="text-sm text-orange-700">
                Showing <span class="font-semibold">{{ firstItem }}-{{ lastItem }}</span> of
                <span class="font-semibold">{{ totalItems }}</span> products
              </div>

              <div class="flex items-center space-x-2">
                <button
                  @click="changePage(currentPage - 1)"
                  :disabled="currentPage === 1"
                  :class="[
                    'px-4 py-2.5 rounded-lg transition-all flex items-center',
                    currentPage === 1
                      ? 'bg-orange-50 text-orange-300 cursor-not-allowed'
                      : 'bg-orange-50 text-orange-600 hover:bg-orange-100 hover:shadow-md active:scale-95',
                  ]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  Previous
                </button>

                <div class="flex space-x-1">
                  <button
                    v-for="page in visiblePages"
                    :key="page"
                    @click="changePage(page)"
                    :class="[
                      'w-10 h-10 rounded-full transition-all flex items-center justify-center font-medium',
                      page === currentPage
                        ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-md'
                        : 'bg-orange-50 text-orange-600 hover:bg-orange-100 hover:shadow-md',
                      page === '...' ? 'cursor-default hover:bg-transparent hover:shadow-none' : '',
                    ]"
                  >
                    {{ page }}
                  </button>
                </div>

                <button
                  @click="changePage(currentPage + 1)"
                  :disabled="currentPage === totalPages"
                  :class="[
                    'px-4 py-2.5 rounded-lg transition-all flex items-center',
                    currentPage === totalPages
                      ? 'bg-orange-50 text-orange-300 cursor-not-allowed'
                      : 'bg-orange-50 text-orange-600 hover:bg-orange-100 hover:shadow-md active:scale-95',
                  ]"
                >
                  Next
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4 ml-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
  <FooterPage/>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import axios from 'axios'
import { useRoute, useRouter } from 'vue-router'
import NavbarPage from '../components/NavbarPage.vue'
import FooterPage from '../components/FooterPage.vue'
import { useCartStore } from '../composobles/useCart.js'
import { Heart } from 'lucide-vue-next'
import { useFavStore } from '../composobles/useFav.js'

const route = useRoute()
const router = useRouter()

const cartStore = useCartStore()
const favStore = useFavStore() 
const { addToCart, increaseQuantity, decreaseQuantity, getQuantity } = cartStore
const { toggleFavourite, isFavourite } = favStore


const searchQuery = ref('')
const selectedCategory = ref('')
const selectedSort = ref('price_asc')
const itemsPerPage = ref(12)
const currentPage = ref(1)


const products = ref([])
const totalItems = ref(0)
const totalPages = ref(1)
const loading = ref(false)
const categories = ref([])


const firstItem = computed(() => {
  return (currentPage.value - 1) * itemsPerPage.value + 1
})

const lastItem = computed(() => {
  return Math.min(currentPage.value * itemsPerPage.value, totalItems.value)
})

const visiblePages = computed(() => {
  const current = currentPage.value
  const total = totalPages.value
  const range = 2

  if (total <= 1) return [1]

  let start = Math.max(2, current - range)
  let end = Math.min(total - 1, current + range)

  if (current <= range + 2) {
    end = Math.min(2 * range + 1, total - 1)
  }

  if (current >= total - range - 1) {
    start = Math.max(total - 2 * range, 2)
  }

  const pages = [1]

  if (start > 2) pages.push('...')

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (end < total - 1) pages.push('...')

  if (total > 1) pages.push(total)

  return pages
})


const fetchSearchResults = async () => {
  try {
    loading.value = true

    const params = {
      q: searchQuery.value,
      category: selectedCategory.value,
      sort: selectedSort.value,
      page: currentPage.value,
      limit: itemsPerPage.value,
    }

    const response = await axios.get('http://localhost:3000/products/search', { params })

    products.value = response.data.products || []
    totalItems.value = response.data.total || 0
    totalPages.value = response.data.totalPages || 1
  } catch (error) {
    console.error('Error fetching search results:', error)
  } finally {
    loading.value = false
  }
}

const fetchCategories = async () => {
  try {
    const response = await axios.get('http://localhost:3000/category')
    categories.value = response.data || []
  } catch (error) {
    console.error('Error fetching categories:', error)
  }
}

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = ''
  selectedSort.value = 'price_asc'
  itemsPerPage.value = 12
  currentPage.value = 1
  updateRoute()
}


const changePage = (newPage) => {
  if (newPage < 1 || newPage > totalPages.value || newPage === '...') return
  currentPage.value = newPage
  updateRoute()
}


const updateRoute = () => {
  router.push({
    query: {
      q: searchQuery.value,
      category: selectedCategory.value,
      sort: selectedSort.value,
      limit: itemsPerPage.value,
      page: currentPage.value,
    },
  })
}

function goToDetail(id) {
  router.push({ name: 'ProductDetail', params: { id } })
}


watch(route, (newRoute) => {
  searchQuery.value = newRoute.query.q || ''
  selectedCategory.value = newRoute.query.category || ''
  selectedSort.value = newRoute.query.sort || 'price_asc'
  itemsPerPage.value = parseInt(newRoute.query.limit) || 12
  currentPage.value = parseInt(newRoute.query.page) || 1
  fetchSearchResults()
})


onMounted(() => {

  searchQuery.value = route.query.q || ''
  selectedCategory.value = route.query.category || ''
  selectedSort.value = route.query.sort || 'price_asc'
  itemsPerPage.value = parseInt(route.query.limit) || 12
  currentPage.value = parseInt(route.query.page) || 1

  fetchSearchResults()
  fetchCategories()
})
</script>

<style scoped>
.list-move,
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(30px);
}

.list-leave-active {
  position: absolute;
  width: calc(25% - 2rem); /* Adjust based on your grid gap */
}

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style>
