<script setup>
import { ref, onMounted } from 'vue';
import { useMenuStore } from '@/stores/counter';

const menus=useMenuStore()
const positionSlide = ref(0)
const slides = ref([
  {
    type: 'text',
    contain: {
      p1: "Envie d’un bon plat sans perdre de temps?",
      p2: " Commandez vos repas préférés directement en ligne et récupérez-les dès qu’ils sont prêts. Chaque jour, nos produits sont soigneusement préparés pour vous garantir fraîcheur, qualité et plaisir à chaque bouchée."
    }
  },
 menus.boissons[3],
 menus.platPrincipaux[3],
 menus.desserts[2]
  // {
  //   type: 'image',
  //   srcSlide: import.meta.env.BASE_URL + 'image/BurgerMaisonFrites.png',
  //   nom: 'Burger+frites😋',
  //   prix:'1500f'
  // },
  // {
  //   type: 'image',
  //   srcSlide: import.meta.env.BASE_URL + 'image/CrêpeChocolat.png',
  //   nom: 'crêpes chocolatés😋',
  //   prix:'1500f'
  // }
])

function prevSlide() {
  positionSlide.value = (positionSlide.value - 1 + slides.value.length) % slides.value.length
}
function nextSlide() {
  positionSlide.value = (positionSlide.value + 1) % slides.value.length
}
function goToSlide(index) {
  positionSlide.value = index
}

onMounted(() => {
  setInterval(nextSlide, 5000)
})

const emit=defineEmits(['food'])
function commandeFunction(met) {
    
    emit('food', met)
}
</script>


<template>
  <div
    class=" flex flex-col justify-center items-end text-white absolute bg-[url(../assets/headerImage.png)] bg-cover bg-center w-full min-h-screen">

    <div class="flex flex-col justify-center items-end text-white  w-full h-full">

      <div class="w-2/5 h-fit mr-[10%]">
        <div v-for="(slide, index) in slides" :key="index" class="transition-opacity duration-1000 ease-in-out h-fit">
          <div v-show="positionSlide === index" class="flex flex-col items-center justify-end" :class="{
            'transition-opacity opacity-100 duration-3000 ease-in-out': positionSlide === index,
            'transition-opacity opacity-0 duration-3000 ease-in-out ': positionSlide !== index
          }">
            <div v-if="slide.type === 'image'" class="shadow-lg h-[35vh] flex flex-col justify-center items-center">
              <div class="relative group overflow-hidden flex flex-col justify-center">
                <img class=" w-[100%] h-[100%] rounded-lg" :src="slide.srcSlide" :alt="index">
                <button @click="commandeFunction(slide)" class="absolute inset-0 flex items-center justify-center bg-black/10 text-amber-50 text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">clic pour ajouter aux commandes</button>
              </div>
              <p class="font-[cursive] text-center m-0 p-0">{{ slide.nom }}</p>
        
            </div>
            <div v-else-if="slide.type === 'text'"
              class="flex flex-col items-center justify-center w-full h-[35vh] text-gray-300 text-center text-xl shadow-lg">
              <p class="w-3/5 font-[cursive]  ">{{ slide.contain.p1 }}</p>
              <p class="w-3/5 mt-3 font-[cursive] ">{{ slide.contain.p2 }}</p>
            </div>
          </div>
        </div>

        <div class="flex flex-col items-center justify-center gap-3 my-3">

          <span class="w-fit flex gap-2 items-center">
            <button v-for="(slide, index) in slides" :key="index" class="w-3 h-3 rounded-full"
              :class="positionSlide === index ? 'bg-white' : 'bg-gray-400'" @click="goToSlide(index)"> </button>
          </span>

          <div class=" flex mt-2 gap-5">
            <button class="bg-orange-900 p-2" @click="prevSlide">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button class="bg-orange-900 p-2" @click="nextSlide">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>

        </div>
      </div>

    </div>
    <!-- <div class="flex flex-col justify-end items-end h-fit mr-[10%]">
      <p class="text- text-[#d6903b] my-[5%]">Livraison rapide & service de qualité, tous les jours.😇</p>
      <button class="bg-orange-900 p-4 cursor-pointer mr-[10%]  rounded-2xl">Commander</button>
    </div> -->
  </div>
</template>

<style scoped></style>