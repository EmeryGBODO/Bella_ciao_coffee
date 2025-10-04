<script setup>
import { ref } from 'vue';
import { useMenuStore } from '@/stores/counter';
const menus=useMenuStore()

const affVar=ref(false)

function afficheImage(i) {
    console.log(i);
    console.log(menus.galerie);
    
    affVar.value=i
    console.log(affVar.value);
}
function suppImage() {
    affVar.value=false
}
</script>


<template>
    <div class="bg-white/80 my-30 flex items-center justify-center">
        <div>
        
            <h2 class="text-4xl font-extrabold text-center text-black/90 mx-90  ">Notre galerie</h2>
            <div class=" mt-10 bg-none">
            <div class="flex items-center justify-center bg-none w-full">
                <div class="transform rotate-45 w-50 h-50 overflow-hidden relative left-24 shadow-lg">
                    <img class="hover:scale-110 absolute inset-0 w-full h-full object-cover transform -rotate-45 " :src="menus.galerie[0].src"  @click="afficheImage(menus.galerie[0].id)" alt="">
                </div>
                <div class=" flex  items-center bg-none w-fit">
        
                    <div class="flex flex-col gap-30 relative left-12">
                        <div class="relative transform rotate-45 overflow-hidden w-50 h-50 shadow-lg" >
        
                        <img class="hover:scale-110 absolute inset-0 w-full h-full object-cover transform -rotate-45 " :src="menus.galerie[1].src" @click="afficheImage(menus.galerie[1].id)" alt="">
                        </div>
        
                        <div class="relative transform rotate-45 overflow-hidden w-50 h-50 shadow-lg" >
        
                        <img class="hover:scale-110 absolute inset-0 w-full h-full object-cover transform -rotate-45 " :src="menus.galerie[2].src" @click="afficheImage(menus.galerie[2].id)" alt="">
                        </div>
                    </div>
        
                        <div class=" w-60 h-60 overflow-hidden transform rotate-45 ">
                            <img class=" w-full h-full object-cover transform -rotate-45 hover:scale-110" :src="menus.galerie[3].src"  @click="afficheImage(menus.galerie[3].id)" alt="">
                        </div>
        
                        <div class="flex flex-col gap-30 relative right-12">
                            <div class=" transform rotate-45 w-50 h-50 overflow-hidden shadow-lg" >
                                <img class="hover:scale-110 w-full h-full object-cover transform -rotate-45" :src="menus.galerie[4].src"  @click="afficheImage(menus.galerie[4].id)" alt="">
                            </div>
                            <div class=" transform rotate-45 w-50 h-50 overflow-hidden shadow-lg" >
                                <img class="hover:scale-110 w-full h-full object-cover transform -rotate-45" :src="menus.galerie[5].src"  @click="afficheImage(menus.galerie[5].id)" alt="">
                            </div>
                        </div>
        
                </div>
                <div class="transform rotate-45 w-50 h-50 overflow-hidden relative right-24 shadow-lg">
                    <img class="hover:scale-110 absolute inset-0 w-full h-full object-cover transform -rotate-45 " :src="menus.galerie[6].src"  @click="afficheImage(menus.galerie[6].id)" alt="">
                </div>
            </div>
            <div class="fixed inset-0  w-full  bg-black/40 z-50 flex justify-around items-center " v-if="affVar!==false" >
                <button class="text-white" @click="affVar=(affVar-1 + menus.galerie.length) % menus.galerie.length">prev</button>
                <div class="relative  flex justify-center">
                    <img class="max-w-[60vh] w-[25vw] rounded shadow-lg" :src="menus.galerie[affVar].src" alt="">
                    <button @click="suppImage" class="absolute top-2 right-2 px-3 py-1 rounded text-white bg-black/60 hover:bg-black"> Fermer </button>
                </div>
                <button class="text-white" @click="affVar=(affVar+1) % menus.galerie.length">next</button>
            </div>
            </div>
        
    </div></div>


</template>

<style scoped>

</style>