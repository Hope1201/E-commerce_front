// src/stores/cartStore.js
import { ref, computed } from 'vue'

const cartItems = ref(JSON.parse(localStorage.getItem('cartItem')) || [])

export function useCartStore() {
  

  function addToCart(product) {
    const existingItem = cartItems.value.find(item => item.id === product.id)
    if (existingItem) {
      existingItem.quantity++
    } else {
      cartItems.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.main_image,
        quantity: 1,
        addedAt: new Date().toISOString()
      })
    }
    saveToLocalStorage()
  }

  function increaseQuantity(prod) {
  const existingItem = cartItems.value.find(item => item.id === prod.id);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cartItems.value.push({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      image: prod.main_image,
      quantity: 1,
      addedAt: new Date().toISOString()
    });
  }
 saveToLocalStorage()
}

 function decreaseQuantity(prod) {
  const itemIndex = cartItems.value.findIndex(item => item.id === prod.id);
  if (itemIndex !== -1) {
    const item = cartItems.value[itemIndex];
    item.quantity--;
    
    if (item.quantity <= 0) {
      cartItems.value.splice(itemIndex, 1);
    }
    saveToLocalStorage()
  }
}

  function saveToLocalStorage() {
    localStorage.setItem('cartItem', JSON.stringify(cartItems.value))
  }

  function removeItem(itemId) {
  const itemIndex = cartItems.value.findIndex(item => item.id === itemId)
  if (itemIndex !== -1) {
    cartItems.value.splice(itemIndex, 1)
    saveToLocalStorage()
  }
}

function clearCart() {
  cartItems.value = []
}

const totalItems = computed(() => 
  cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
)

const totalPrice = computed(() => 
  cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
)


  return {
    cartItems,
    totalItems,
    totalPrice,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
    getQuantity: (productId) => {
      const item = cartItems.value.find(item => item.id === productId)
      return item ? item.quantity : 0
    }
  }
}