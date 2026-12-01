<!-- <script setup lang="ts">
import { ref, onMounted } from 'vue'

const pesanServer = ref('Memuat data dari server...')

onMounted(async () => {
  const res = await fetch('/api/hello')
  const data = await res.json()
  pesanServer.value = data.pesan
})
</script> -->
<script setup lang="ts">
import { ref, onMounted } from 'vue'

const pesanServer = ref('Memuat data dari server...')

onMounted(async () => {
  const res = await fetch('/api/hello')
  const data = (await res.json()) as { pesan: string }
  pesanServer.value = data.pesan
})
</script>

<template>
  <main style="font-family: sans-serif; padding: 2rem;">
    <h1>Sistem Peminjaman Ruang</h1>
    <p>Respon Backend: <strong>{{ pesanServer }}</strong></p>
  </main>
</template>
