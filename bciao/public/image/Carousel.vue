<script setup>
import { ref } from 'vue';


const positionSlide = ref(2)
const slides = ref([
  {
    type: 'image',
    src: import.meta.env.BASE_URL + 'image/café-expresso.jfif'
  },
  {
    type: 'text',
    contain: 'Votre pause gourmande à portée de clic. Découvrez notre menu, personnalisez vos plats et commandez en quelques instants.'
  },
  {
    type: 'image',
    src: import.meta.env.BASE_URL + 'image/Burger maison + frites.jfif'
  },
  {
    type: 'image',
    src: import.meta.env.BASE_URL + 'image/Crêpe au chocolat.jfif'
  }
])
</script>

<template>



  <div
    class=" flex flex-col justify-center items-end text-white absolute bg-[url(../assets/headerImage.png)] bg-cover bg-center w-full min-h-screen">


    <div class="w-2/5 h-fit mr-[10%]">
      <div v-for="(slide, index) in slides" :key="index">
        <div v-show="positionSlide === index" class="h-64">
          <div v-if="slide.type === 'image'"><img class="h-full" :src="slide.src" :alt="index">{{ slide.src }}</div>
          <div v-else-if="slide.type ==='text'" class="text-2xl">{{ slide.contain }}</div>
        </div>
      </div>
      <p class="text-xl text-[#d6903b] my-[5%]">Livraison rapide & service de qualité, tous les jours.😇</p>
      <button class="bg-orange-900 p-2 cursor-pointer">Commander</button>
    </div>
    <!-- <div class="w-2/5 h-fit mr-[10%]">
       <p class="text-2xl">Votre pause gourmande à portée de clic</p>
       <p class="text-2xl ">Découvrez notre menu, personnalisez vos plats et commandez en quelques instants.</p>
       <p class="text-xl text-[#d6903b] my-[5%]">Livraison rapide & service de qualité, tous les jours.😇</p>
       <button class="bg-orange-900 p-2 cursor-pointer">Commander</button>
     </div> -->

  </div>
</template>

<style scoped></style>