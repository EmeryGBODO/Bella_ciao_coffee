<script setup>
import { ref } from 'vue';
import Footer from '@/components/Footer.vue';
import Header from '@/components/Header.vue';
import ModaleCommande from '@/components/ModaleCommande.vue';
import { useMenuStore } from '@/stores/counter';

const menus=useMenuStore()
const toggle=ref(false)

</script>

<template>
    <div>
    <header class="sticky top-0 w-full z-30">
        <Header class="bg-gray-900 bg-cover bg-center"/>
        <ModaleCommande class="mx-auto" />
    </header>
    <main>
        <slot></slot>
    </main>
    <footer>
     <Footer></Footer>
    </footer>
    </div>
</template>

<style scoped>

</style>