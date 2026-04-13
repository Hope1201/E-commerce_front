<template>
  <section class="p-3 bg-gradient-to-b from-amber-50 to-orange-50 sm:p-0 bg-white ">
    <div v-if="loading" class="flex justify-center items-center h-96">
      <div
        class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500"
      ></div>
    </div>

    <div v-else class="relative">
      <Swiper
        :modules="[Navigation, Pagination]"
        :slides-per-view="2"
        :space-between="10"
        :grabCursor="true"
        :centeredSlides="false"
        :loop="true"
        :breakpoints="{
          480: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }"
        :navigation="{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }"
        :pagination="{
          clickable: true,
          el: '.swiper-pagination',
          type: 'bullets',
        }"
        class="product-swiper sm:bg-white "
      >
        <SwiperSlide v-for="product in categories" :key="product.id" >
          <div class="relative group ">
            <!-- Product Card -->
            <div
              class="w-full h-full group box-border border border-orange-200 overflow-hidden flex rounded-2xl cursor-pointer flex-col items-start bg-white transition-all duration-300 ease-in-out transform group-hover:-translate-y-2 group-hover:shadow-xl sm:  "
              role="button"
              @click="goToDetail(product.id)"
            >
              <!-- Product Image -->
              <div class="flex relative  ">
                <div class="w-full bg-white flex items-center justify-center  ">
                  <div class="bg-gray-200" v-if="!product.main_image"></div>
                  <img
                    v-else
                    :src="product.main_image"
                    alt="product image"
                    class="w-full h-full object-contain"
                  />
                </div>
              </div>

              <!-- Product Info -->
              <div class="w-full p-5 pt-2 [@media(min-width:375px)]: text-sm ">
                <div class="flex flex-col" >
                <h3
                  class=" text-gray-900 mb-1 truncate hover:text-orange-700 transition-colors sm: text-base font-semibold "
                >
                  {{ product.name }}
                </h3>
                 <p class="text-gray-600 text-sm mt-3 line-clamp-2 sm:mt-2 ">{{ product.description }}</p>
                
                  <p class="text-lg font-bold text-orange-700 ">{{ product.price }} TMT </p>
                </div>

                <!-- Add to Cart -->
                <!-- Replace the current Add to Cart button with this conditional block -->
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
                      class="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-medium rounded-lg hover:opacity-90 transition-opacity shadow-md flex items-center justify-center gap-2 [@media(min-width:375px)]: text-sm "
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
                    class="mt-4 text-orange-500 border p-2 hover:bg-orange-50 rounded-lg transition-colors "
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
          </div>
        </SwiperSlide>
      </Swiper>

      <!-- Custom Navigation -->
      <div
        class="swiper-button-prev !hidden sm:!flex !h-3 !w-3 md:!flex !h-12 !w-12 !rounded-full !bg-white !shadow-lg !text-orange-800 hover:!bg-orange-50 transition-all after:!text-sm after:!font-bold after:!text-orange-800 !top-[45%]"
      ></div>
      <div
        class="swiper-button-next !hidden sm:!flex !h-5 !w-5 md:!flex !h-12 !w-12 !rounded-full !bg-white !shadow-lg !text-orange-800 hover:!bg-orange-50 transition-all after:!text-sm after:!font-bold after:!text-orange-800 !top-[45%] "
      ></div>

      <!-- Custom Pagination -->
      <div class="swiper-pagination !relative !mt-6 !bottom-0 sm:!mt-0 bg-white "></div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination } from 'swiper'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { useRouter } from 'vue-router'
import { Heart } from 'lucide-vue-next'
import { useCartStore } from '../composobles/useCart.js'
import { useFavStore } from '../composobles/useFav.js'


const router = useRouter()
const cartStore = useCartStore()
const favStore = useFavStore()
const { addToCart, increaseQuantity, decreaseQuantity, getQuantity } = cartStore
const { toggleFavourite, isFavourite } = favStore


const categories = ref([])
const loading = ref(true)
const favouriteItem = ref([])

onMounted(() => {
  loadProducts()
 
  const fav = localStorage.getItem('favouriteProd')
  favouriteItem.value = fav ? JSON.parse(fav) : []
})

async function loadProducts() {
  loading.value = true
  try {
    const response = await axios.get('http://localhost:3000/category/8')
    categories.value = response.data.result
  } catch (err) {
    console.error('Failed to load data:', err)
  } finally {
    loading.value = false
  }
}

function goToDetail(id) {
  router.push({ name: 'ProductDetail', params: { id } })
}
</script>

<style scoped>
.product-swiper {
  --swiper-theme-color: #ea580c;
  --swiper-navigation-size: 24px;
  --swiper-pagination-bullet-size: 10px;
  --swiper-pagination-bullet-inactive-color: #ea580c;
  --swiper-pagination-bullet-inactive-opacity: 1;
  --swiper-pagination-bullet-horizontal-gap: 6px;
}

.swiper-button-prev,
.swiper-button-next {
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.swiper-button-prev:hover,
.swiper-button-next:hover {
  background: #fff;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.swiper-pagination-bullet {
  transition: all 0.3s ease;
  background: #ea580c !important;
  opacity: 1 !important;
}

.swiper-pagination-bullet-active {
  width: 30px;
  border-radius: 4px;
  background: linear-gradient(to right, #f59e0b, #ea580c) !important;
}

.swiper-slide {
  padding: 5px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

 .swiper-slide {
  animation: fadeIn 0.5s ease-out forwards;
  animation-delay: calc(0.1s * var(--swiper-slide-index));
}
</style>
