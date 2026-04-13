<template>
  <NavbarPage class="fixed top-0 left-0 w-full z-50 shadow-md backdrop-blur-sm bg-white/90" />
  <div class="min-h-screen bg-gradient-to-b from-orange-50 to-orange-100 pt-15  ">
    <div class="max-w-7xl mx-auto px-4 py-8 sm:px-10 ">
      <!-- Category Header -->
      <div class="mb-12 text-center sm:mb-7 ">
        <div class="inline-block bg-orange-100 rounded-full p-2 mb-4">
          <div class="bg-orange-200 rounded-full p-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-10 w-10 text-orange-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
        </div>
        <h1 class="text-4xl sm:text-3xl md:text-5xl font-bold text-orange-800 tracking-tight  ">
          {{ categoryName }}
        </h1>
        <div
          class="mt-4 h-1 w-32 bg-gradient-to-r from-orange-300 to-orange-400 mx-auto rounded-full sm:mt-2 "
        ></div>
        <p class="mt-4 text-orange-600 max-w-2xl mx-auto">
          Discover our carefully curated selection of premium products
        </p>
      </div>

      <!-- Loading state -->
      <div
        v-if="loading"
        class="grid grid-cols-2 [@media(min-width:375px)]:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >
        <div
          v-for="i in 3"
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

      <div v-else>
        <div
          v-if="products.length === 0"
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
            We couldn't find any products in this category. Try another category or check back
            later.
          </p>
        </div>

        <transition-group
          v-else
          name="list"
          tag="div"
          class="grid grid-cols-2 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <div
            v-for="product in products"
            :key="product.id"
            class="bg-white rounded-[10px] shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-orange-100  "
            @click="goToDetail(product.id)"
          >
            <div class="relative h-56 overflow-hidden group">
              <img
                :src="product.main_image || '/placeholder-image.jpg'"
                :alt="product.name"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 min-w-50px "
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
                <h3 class="text-lg font-bold text-gray-800 line-clamp-1 sm:text-md font-semibold ">{{ product.name }}</h3>
                <p class="text-gray-800 font-[500] text-md mt-2 sm:text-lg">{{ product.price }} TMT </p>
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
        <div class="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div class="text-sm text-orange-700">
            Showing <span class="font-semibold">{{ pagination.from }}-{{ pagination.to }}</span> of
            <span class="font-semibold">{{ pagination.totalItems }}</span> products
          </div>

          <div class="flex items-center space-x-2">
            <button
              @click="changePage(pagination.currentPage - 1)"
              :disabled="pagination.currentPage === 1"
              :class="[
                'px-4 py-2.5 rounded-lg transition-all flex items-center',
                pagination.currentPage === 1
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
                  page === pagination.currentPage
                    ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-md'
                    : 'bg-orange-50 text-orange-600 hover:bg-orange-100 hover:shadow-md',
                  page === '...' ? 'cursor-default hover:bg-transparent hover:shadow-none' : '',
                ]"
              >
                {{ page }}
              </button>
            </div>

            <button
              @click="changePage(pagination.currentPage + 1)"
              :disabled="pagination.currentPage === pagination.totalPages"
              :class="[
                'px-4 py-2.5 rounded-lg transition-all flex items-center',
                pagination.currentPage === pagination.totalPages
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
  </div>
  <FooterPage />
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import NavbarPage from '../components/NavbarPage.vue'
import FooterPage from '../components/FooterPage.vue'
import { Heart } from 'lucide-vue-next'
import { useCartStore } from '../composobles/useCart.js'
import {useFavStore} from '../composobles/useFav.js'
const router = useRouter()
const route = useRoute()
const categoryId = ref(route.params.categoryId)
const categoryName = ref('Featured Products')
const products = ref([])
const loading = ref(true)
const cartStore = useCartStore()
const favStore = useFavStore()
const { addToCart, increaseQuantity, decreaseQuantity, getQuantity } = cartStore
const { toggleFavourite, isFavourite } = favStore

const pagination = ref({
  currentPage: 1,
  totalPages: 4,
  totalItems: 32,
  from: 1,
  to: 8,
  limit: 8,
})

async function fetchProducts() {
  loading.value = true
  try {
    const { data } = await axios.get(`http://localhost:3000/category/${categoryId.value}`, {
      params: { page: pagination.value.currentPage, limit: pagination.value.limit },
    })

    products.value = data.result
    categoryName.value = products.value[0]?.category_name || 'Products'

    const apiPage = data.pagination
    pagination.value = {
      ...pagination.value,
      currentPage: apiPage.page,
      totalPages: apiPage.totalPages,
      totalItems: apiPage.totalItems,
      from: (apiPage.page - 1) * pagination.value.limit + 1,
      to: Math.min(apiPage.page * pagination.value.limit, apiPage.totalItems),
    }
  } catch (err) {
    console.error('Error fetching products:', err)
  } finally {
    loading.value = false
  }
}

watch(
  () => route.params.id,
  (newId) => {
    categoryId.value = newId
    pagination.value.currentPage = 1
    fetchProducts()
  },
  { immediate: true },
)

const visiblePages = computed(() => {
  const current = pagination.value.currentPage
  const total = pagination.value.totalPages
  const range = 2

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

function goToDetail(id) {
  router.push({ name: 'ProductDetail', params: { id } })
}

// const showEllipsis = computed(() => {
//   return visiblePages.value.includes('...');
// });

function changePage(newPage) {
  if (newPage < 1 || newPage > pagination.value.totalPages || newPage === '...') return

  pagination.value.currentPage = newPage
  fetchProducts()

  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}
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
</style>
