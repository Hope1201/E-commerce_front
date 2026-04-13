<template>
  <div class="max-w-md mx-auto p-6 bg-white shadow rounded-2xl">
    <h2 class="text-xl font-semibold mb-4">Register Project Attendance</h2>

    <!-- Person ID -->
    <div class="mb-3">
      <label class="block mb-1 text-sm font-medium">Person ID</label>
      <input
        v-model="person_id"
        type="number"
        class="w-full border rounded-lg p-2"
        placeholder="Enter Person ID"
      />
    </div>

    <!-- Project ID -->
    <div class="mb-3">
      <label class="block mb-1 text-sm font-medium">Project ID</label>
      <input
        v-model="project_id"
        type="number"
        class="w-full border rounded-lg p-2"
        placeholder="Enter Project ID"
      />
    </div>

    <!-- Submit -->
    <button
      @click="submitPerson"
      :disabled="loading"
      class="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
    >
      {{ loading ? 'Submitting...' : 'Submit' }}
    </button>

    <!-- Messages -->
    <p v-if="successMsg" class="mt-3 text-green-600">{{ successMsg }}</p>
    <p v-if="errorMsg" class="mt-3 text-red-600">{{ errorMsg }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const project_id = ref('')
const person_id = ref('')
const loading = ref(false)
const successMsg = ref(null)
const errorMsg = ref(null)

async function submitPerson() {
  errorMsg.value = null
  successMsg.value = null
  loading.value = true

  try {
    const formData = new FormData()
    formData.append('project_id', project_id.value)
    formData.append('person_id', person_id.value)

    const resp = await axios.post(
      'http://192.168.1.149:3000/api/project-attend',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    )

    successMsg.value = resp.data?.message ?? 'Successfully registered'
  } catch (err) {
    console.error('error in fetching', err)
    errorMsg.value = err.response?.data?.message || err.message || 'Unknown error'
  } finally {
    loading.value = false
  }
}
</script>
