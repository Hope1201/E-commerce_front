<template>
  <div
    class="w-full bg-gradient-to-b from-amber-50 to-orange-50 flex flex-col items-center min-h-screen"
  >
    


    <UserNavbar class="fixed top-0 left-0 w-full z-50 shadow-md backdrop-blur-sm bg-white/90" />

    <main class="pt-24 pb-12 space-y-16 w-full max-w-7xl px-4">
      <!-- Hero Banner -->
      <section
        class="relative rounded-3xl overflow-hidden shadow-2xl max-h-[500px] border-4 border-white sm:h-[300px] mb-10 md:h-[400px] lg:h-[500px] xl:h-[600px]   "
      >
        <!-- Loading  -->
        <div v-if="loading" class="absolute inset-0 bg-orange-50 flex items-center justify-center">
          <div
            class="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500"
          ></div>
        </div>

        <!-- Banner Swiper -->
        <Swiper
          v-else
          :modules="[Navigation, Pagination, Autoplay, EffectFade]"
          :slides-per-view="1"
          :space-between="0"
          :loop="true"
          :autoplay="{ delay: 5000, disableOnInteraction: false }"
          :pagination="{ clickable: true }"
          :navigation="true"
          :effect="'fade'"
          class="w-full h-full"
        >
          <SwiperSlide v-for="(banner, index) in banners" :key="index">
            <div class="relative h-full w-full">
              <!-- Banner Image -->
              <img :src="banner.image" :alt="banner.title" class="w-full h-full object-cover" />

              <!-- Overlay -->
              <div
                class="absolute inset-0 bg-gradient-to-r from-orange-900/50 to-orange-800/40"
              ></div>

              <!-- Content -->
              <div class="absolute inset-0 flex flex-col justify-center px-10 md:px-20 z-10">
                <div class="max-w-2xl">
                  <h1
                    class="text-4xl md:text-6xl font-bold text-white mb-4 font-serif drop-shadow-lg"
                  >
                    {{ banner.title }}
                  </h1>
                  <p class="text-xl md:text-2xl text-amber-100 mb-8 max-w-lg drop-shadow">
                    {{ banner.subtitle }}
                  </p>
                  <button
                    class="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-all transform hover:animate-pulse"
                    @click="goToProduct"
                  >
                    Shop now
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>

      <!-- Promo Banners Section -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:grid-cols-1 gap-3 mb-10 ">
        <div
          class="bg-gradient-to-br from-orange-50 to-amber-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative overflow-hidden border border-orange-200 sm:h-[100px] flex flex-col justify-center mx-10 "
        >
          <div class="absolute -right-10 -top-10 w-40 h-40 bg-amber-200/20 rounded-full"></div>
          <h3 class="text-xl font-bold text-gray-900 mb-2 relative z-10">Summer Sale</h3>
          <p class="text-gray-600 mb-4 relative z-10 ">Up to 50% off on summer collection</p>
          
          <div class="absolute right-0 bottom-0 w-32 h-32 bg-orange-500/10 rounded-tl-full"></div>
        </div>

        <div
          class="bg-gradient-to-br from-orange-50 to-amber-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative overflow-hidden border border-orange-200 sm:h-[100px] flex flex-col justify-center mx-10 "
        >
          <div class="absolute -left-10 -top-10 w-40 h-40 bg-amber-200/20 rounded-full"></div>
          <h3 class="text-xl font-bold text-gray-900 mb-2 relative z-10">New Arrivals</h3>
          <p class="text-gray-600 mb-4 relative z-10">Discover our latest collection</p>
          
          <div class="absolute right-0 bottom-0 w-32 h-32 bg-orange-500/10 rounded-tl-full"></div>
        </div>

        <div
          class="bg-gradient-to-br from-orange-50 to-amber-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative overflow-hidden border border-orange-200 sm:h-[100px] flex flex-col justify-center mx-10 "
        >
          <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-amber-200/20 rounded-full"></div>
          <h3 class="text-xl font-bold text-gray-900 mb-2 relative z-10">Free Shipping</h3>
          <p class="text-gray-600 mb-4 relative z-10">On orders over 100 TMT</p>
          
          <div class="absolute left-0 top-0 w-32 h-32 bg-orange-500/10 rounded-br-full"></div>
        </div>
      </section>

      <!-- Category Sections with Modern Design -->
      <section class="bg-white rounded-3xl shadow-xl overflow-hidden border border-orange-100">
        <div class="p-5 sm:p-4">
          <div class="flex justify-between items-center mb-2">
            <h2 class="text-3xl font-bold text-gray-900 font-serif ml-2 sm: text-md">Handmade Accessories</h2>
            <router-link
              to="/category/8"
              class="text-orange-600 font-medium hover:text-orange-800 transition-colors flex items-center"
            >
              View All
              <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
            </router-link>
          </div>
          <CategoriesPage1 />
        </div>
      </section>

      <section class="bg-white rounded-3xl shadow-xl overflow-hidden border border-orange-100">
        <div class="p-5">
          <div class="flex justify-between items-center mb-2">
            <h2 class="text-3xl font-bold text-gray-900 font-serif ml-2 ">Art</h2>
            <router-link
              to="/category/8"
              class="text-orange-600 font-medium hover:text-orange-800 transition-colors flex items-center"
            >
              View All
              <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
            </router-link>
          </div>
          <ArtCategory/>
        </div>
      </section>

      <section class="bg-white rounded-3xl shadow-xl overflow-hidden border border-orange-100">
        <div class="p-5">
          <div class="flex justify-between items-center mb-2">
            <h2 class="text-3xl font-bold text-gray-900 font-serif ml-2 ">Baby</h2>
            <router-link
              to="/category/8"
              class="text-orange-600 font-medium hover:text-orange-800 transition-colors flex items-center"
            >
              View All
              <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
            </router-link>
          </div>
          <BabyPage/>
        </div>
      </section>

      <section class="bg-white rounded-3xl shadow-xl overflow-hidden border border-orange-100">
        <div class="p-5">
          <div class="flex justify-between items-center mb-2">
            <h2 class="text-3xl font-bold text-gray-900 font-serif ml-2 ">Book</h2>
            <router-link
              to="/category/8"
              class="text-orange-600 font-medium hover:text-orange-800 transition-colors flex items-center"
            >
              View All
              <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
            </router-link>
          </div>
          <BookPage/>
        </div>
      </section>

      <section class="bg-white rounded-3xl shadow-xl overflow-hidden border border-orange-100">
        <div class="p-8">
          <ProductPagin />
        </div>
      </section>

      <!-- Newsletter Section -->
      <section
        class="bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl p-10 text-center text-white shadow-xl"
      >
        <div class="max-w-2xl mx-auto">
          <h2 class="text-3xl font-bold mb-4 font-serif">Join Our Artisan Circle</h2>
          <p class="text-amber-100 mb-8">
            Subscribe for exclusive offers, craft stories, and new product updates
          </p>
          <div class="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              class="flex-grow px-5 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              class="px-6 py-3 bg-white text-orange-700 font-semibold rounded-full hover:bg-amber-50 transition-colors transform hover:scale-105"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
    <FooterPage />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper'
import {useRouter} from 'vue-router'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'
import UserNavbar from '../components/NavbarPage.vue'
import CategoriesPage1 from '../components/AcessoriesPage.vue'
import ArtCategory from '../components/ArtCategory.vue'
import BabyPage from '../components/BabyCategory.vue'
import BookPage from '../components/BookCategory.vue'
import FooterPage from '../components/FooterPage.vue'
import ProductPagin from '../components/ProductPagin.vue'

const router= useRouter();

 function goToProduct(){
  router.push('/search')
}

// Banner data
const banners = ref([])
const loading = ref(true)

// Fetch banners from backend
onMounted(async () => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 800))

    banners.value = [
      {
        id: 1,
        title: 'Unique Handmade Gifts',
        subtitle: 'Thoughtful creations for special occasions',
        buttonText: 'Shop Gifts',
        image:
          'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1771&q=80',
      },
      {
        id: 2,
        title: 'Artisan Crafted Wearings',
        subtitle: 'Comfortable, sustainable clothing made with care',
        buttonText: 'Browse Collection',
        image:
          'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1615&q=80',
      },
      {
        id: 3,
        title: 'Handcrafted Accessories',
        subtitle: 'Unique pieces to complement your style',
        buttonText: 'Discover Accessories',
        image:
          'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
      },
      {
        id: 4,
        title: 'Baby Essentials',
        subtitle: 'Gentle, handmade clothing for little ones',
        buttonText: 'Shop Baby Wear',
        image:
          'https://i.pinimg.com/736x/7a/c8/82/7ac8820e60eb7df6f4e771c6507b70a6.jpg',
      },
      {
        id: 5,
        title: 'Artisan Books & Journals',
        subtitle: 'Hand-bound stories and creativity companions',
        buttonText: 'Explore Books',
        image:
          'https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
      },
    ]
  } catch (err) {
    console.error('Failed to load banners:', err)
  } finally {
    loading.value = false
  }
})
</script>

<style>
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

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

.swiper {
  --swiper-theme-color: #fff;
  --swiper-pagination-bullet-size: 12px;
  --swiper-pagination-bullet-inactive-color: rgba(255, 255, 255, 0.5);
  --swiper-pagination-bullet-inactive-opacity: 1;
  --swiper-pagination-bullet-horizontal-gap: 6px;
}

.swiper-pagination-bullet {
  transition: all 0.3s ease;
  border: 2px solid white;
  background: transparent;
  opacity: 1;
}

.swiper-pagination-bullet-active {
  background: white;
  width: 24px;
  border-radius: 4px;
}

.swiper-button-next,
.swiper-button-prev {
  background: rgba(255, 255, 255, 0.2);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  backdrop-filter: blur(4px);
  transition: all 0.3s ease;
}

.swiper-button-next:hover,
.swiper-button-prev:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.1);
}

.swiper-button-next:after,
.swiper-button-prev:after {
  font-size: 1.5rem;
  color: white;
  font-weight: bold;
}

/* Animation for banner content */
.swiper-slide-active h1 {
  animation: fadeInUp 0.8s ease forwards;
}

.swiper-slide-active p {
  animation: fadeInUp 0.8s ease 0.2s forwards;
}

.swiper-slide-active button {
  animation: fadeInUp 0.8s ease 0.4s forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.font-serif {
  font-family: 'Playfair Display', serif;
}

.drop-shadow {
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.drop-shadow-lg {
  text-shadow: 0 4px 6px rgba(0, 0, 0, 0.4);
}
</style>
