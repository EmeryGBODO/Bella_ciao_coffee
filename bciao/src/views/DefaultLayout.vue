<script setup>
import { onMounted, ref } from 'vue';
import Footer from '@/components/Footer.vue';
import Header from '@/components/Header.vue';
import { Transition } from 'vue';
import Carousel from '@/components/Carousel.vue';

const isScroll = ref(false)

const handleScroll = () => {
  isScroll.value = window.scrollY > 0;
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

</script>

<template>
  <div>

   <Carousel/>

    <header id="header" :class="['transition-colors duration-300',isScroll ? 'bg-gray-900' : 0]" class="sticky top-0 z-10" >
      <Header />
    </header>

    <main class="mt-[100vh]">
      <slot></slot>
    </main>
    <footer>
      <Footer/>
    </footer>
  </div>
</template>

<style scoped></style>