import { createRouter, createWebHistory } from 'vue-router'
import SignUp from '@/components/SignUp.vue'
import { useAuth } from '@/composobles/useAuth'
import loginPage from '@/components/loginPage.vue'
import UserHome from '../views/UserHome.vue'
import ProductDetail from '../views/ProductDetail2.vue'
import CartPage from '../views/CartPage.vue'
import OrderList from '../views/OrderList.vue'
import OrderDetail from '../views/OrderDetail.vue'
import OrderPage from '../views/OrderPage.vue'
import CategoryProd from '../views/CategoryProduct.vue'
import ProfilePage from '../views/ProfilePage.vue'
import favouritesPage from '../views/favouritesPage.vue'
import SearchPage from '../components/SearchResult.vue'
import RegisterPage from '@/components/RegisterPage.vue'
const routes = [
  {
    path: '/',
    name: 'Home',
    component: UserHome,
  },
  {
    path: '/signup',
    name: 'SignUp',
    component: SignUp,
  },
  {
    path: '/login',
    name: 'Login',
    component: loginPage,
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    props: true,
  },
  
  {
    path: '/cart',
    name: 'CartPage',
    component: CartPage,
  },
  {
    path: '/orders',
    name: 'Orders',
    component: OrderList,
  },
  {
    path: '/detail/:id',
    name: 'OrderDetail',
    component: OrderDetail,
    props: true,
  },
  {
    path: '/order',
    name: 'OrderPage',
    component: OrderPage,
  },
  {
    path: '/category/:id',
    name: 'CategoryProd',
    component: CategoryProd,
    props:true,
  },
  {
    path: '/profile',
    name: 'ProfilePage',
    component: ProfilePage
  },
  {
    path: '/favourite',
    name: 'FavouritePage',
    component: favouritesPage
  },
  {
    path: '/search',
    name: 'SearchResult',
    component: SearchPage
  },
  {
    path: '/registerPerson',
    name: 'RegisterPerson',
    component: RegisterPage
  }
]
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // always scroll to top on navigation
    return { left: 0, top: 0 }
  }
})

export default router
