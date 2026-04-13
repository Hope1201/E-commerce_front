import axios from "axios"
import {ref} from 'vue'
const selectedProd = ref([])

const fetchDetails = async (prodId) => {
    try {
        const token = localStorage.getItem('token')
        const response = await axios.get(`http://localhost:3000/products/${prodId}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
    } catch (error) {
    console.error('Error fetching movie detail:', error)
  }
}