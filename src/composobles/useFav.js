import { ref, computed } from 'vue'

const favItem = ref(JSON.parse(localStorage.getItem('favouriteProd')) || [])
export function useFavStore(){
const favCount = computed(() => favItem.value.length)
 function toggleFavourite(prod) {
  const idx = favItem.value.findIndex(f => f.id === prod.id)
  if (idx === -1) favItem.value.push(prod)
  else favItem.value.splice(idx, 1)
  saveToLocalStorage()
}

function saveToLocalStorage() {
    localStorage.setItem('favouriteProd', JSON.stringify(favItem.value))
  }

function isFavourite(id) {
  return favItem.value.some(item => item.id === id)
}

function removeFromFavorites(id){
  favItem.value = favItem.value.filter(item => item.id !== id)
  localStorage.setItem('favouriteProd', JSON.stringify(favItem.value))
}

return{
    favCount,
    toggleFavourite,
    isFavourite,
    removeFromFavorites
}

}