<template>
<NavbarPage class="fixed top-0 left-0 w-full z-50 shadow-md backdrop-blur-sm bg-white/90" />
  <div class="min-h-[75vh] bg-orange-50 p-10 mt-15 md:p-14">
    <div class="max-w-6xl mx-auto">
      <button 
        @click="$router.back()"
        class="flex items-center text-orange-700 hover:text-orange-900 transition-colors mb-6"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
        </svg>
        Back
      </button>

      <div v-if="loading" class="text-center py-20">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        <p class="mt-4 text-orange-800">Loading product details...</p>
      </div>

      <div v-if="product" class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
          <!-- Image Gallery -->
          <div class="gallery-container">
            <!-- Main Swiper -->
            <swiper
              :modules="[Thumbs, Navigation, Pagination, EffectFade]"
              :thumbs="{ swiper: thumbsSwiper }"
              :navigation="true"
              :pagination="{ clickable: true }"
              :effect="'fade'"
              :speed="600"
              class="main-swiper rounded-lg overflow-hidden"
            >
              <swiper-slide v-for="(image, index) in product.images" :key="index">
                <div class=" w-full h-full flex items-center">
                  <img 
                    :src="image" 
                    :alt="`Product image ${index + 1}`" 
                    class="object-cover w-full h-full"
                  />
                </div>
              </swiper-slide>
            </swiper>
            
            <!-- Thumbnail Swiper -->
            <swiper
              @swiper="setThumbsSwiper"
              :modules="[Thumbs]"
              :spaceBetween="10"
              :slidesPerView="4"
              :freeMode="true"
              :watchSlidesProgress="true"
              class="thumb-swiper mt-4"
            >
              <swiper-slide v-for="(image, index) in product.images" :key="index">
                <div class="aspect-w-1 aspect-h-1 cursor-pointer border-2 border-transparent transition-all duration-300 rounded-md overflow-hidden hover:border-orange-300"
                  :class="{ 'border-orange-500': activeThumb === index }"
                  @click="activeThumb = index"
                >
                  <img 
                    :src="image" 
                    :alt="`Thumbnail ${index + 1}`" 
                    class="object-cover w-full h-full"
                  />
                </div>
              </swiper-slide>
            </swiper>
          </div>
          
          <!-- Product Details -->
          <div>
            <div class="mb-6">
              <span class="inline-block px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium mb-3">
                <div class="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4 text-green-500 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span class="text-xs text-gray-600">
                    {{ product.stock > 0 ? `${product.stock} in stock` : 'Out of stock' }}
                  </span>
                </div>
              </span>
              <h1 class="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-3">
                {{ product.name }}
              </h1>
              <p class="text-orange-700 text-2xl font-semibold mb-6">
              {{ product.price }} TMT
              </p>
              
              <p class="text-gray-600 mb-8 leading-relaxed">
                {{ product.description }}
              </p>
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
            
            <div class="bg-orange-50 rounded-lg p-4 border border-orange-100 mt-5">
              <div class="flex">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <p class="text-orange-800 text-sm">
                  <span class="font-medium">Handmade Guarantee:</span> Each piece is uniquely crafted. 
                  Slight variations may occur, making your item truly one-of-a-kind.
                </p>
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
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import NavbarPage from '../components/NavbarPage.vue'
import FooterPage from '../components/FooterPage.vue'
import { useCartStore } from '../composobles/useCart.js'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Thumbs, Navigation, Pagination, EffectFade } from 'swiper'
import { Heart } from 'lucide-vue-next'
import { useFavStore } from '../composobles/useFav.js'
import 'swiper/css'
import 'swiper/css/thumbs'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

const cartStore = useCartStore()
const { addToCart, increaseQuantity, decreaseQuantity, getQuantity } = cartStore
const favStore = useFavStore()
const { toggleFavourite, isFavourite } = favStore

const route = useRoute()
const productId = route.params.id
const product = ref(null)
const loading = ref(true)
const activeThumb = ref(0)
const thumbsSwiper = ref(null)


function setThumbsSwiper(swiper) {
  thumbsSwiper.value = swiper
}

async function fetchDetails() {
  try {
    const res = await axios.get(
      `http://localhost:3000/products/detail/${productId}`
    )
    product.value = res.data
  } catch (err) {
    console.error('Error fetching product detail:', err)
  } finally {
    loading.value = false
  }
}

onMounted(fetchDetails)

</script>

<style scoped>
.gallery-container {
  position: relative;
}

.main-swiper {
  height: 500px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
}

.thumb-swiper {
  height: 100px;
}

.swiper-slide {
  opacity: 0.6;
  transition: opacity 0.3s ease;
}

.swiper-slide-thumb-active {
  opacity: 1;
}

:deep(.swiper-button-prev),
:deep(.swiper-button-next) {
  color: #ea580c;
  background: rgba(255, 255, 255, 0.8);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

:deep(.swiper-button-prev):hover,
:deep(.swiper-button-next):hover {
  background: white;
  transform: scale(1.1);
}

:deep(.swiper-button-prev)::after,
:deep(.swiper-button-next)::after {
  font-size: 18px;
  font-weight: bold;
}

:deep(.swiper-pagination-bullet) {
  background: #d1d5db;
  opacity: 1;
  width: 10px;
  height: 10px;
}

:deep(.swiper-pagination-bullet-active) {
  background: #ea580c;
}
</style>