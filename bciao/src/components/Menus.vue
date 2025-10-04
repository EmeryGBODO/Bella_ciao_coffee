<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useMenuStore } from '@/stores/counter';
import router from '@/router';

const route = useRoute()
const menus = useMenuStore()

const emit=defineEmits(['food'])
function commandeFunction(met) {
    
    emit('food', met)
}
</script>

<template>
    
        <section class="w-[80%] mx-auto my-0 ">
            <div class="flex flex-col items-center justify-center"><img class="w-1/8" src="../../public/image/logoMenu.png" alt="">
                <h1 class="text-4xl text-center mb-10 font-extrabold">MENUS</h1>
            </div>

            
            <div>
                <ul class="flex justify-center gap-25 font-extrabold text-[#b37804]">
                    <li><a href="#entrees">Entrées</a></li>
                    <li><a href="#plats">Plats principaux</a></li>
                    <li><a href="#boissons">Boissons</a></li>
                    <li><a href="#desserts">Desserts</a></li>
                </ul>
            </div>
            
           
                <section class="flex mx-auto  w-[80%] mt-20">
                    
                    <div class="w-[60%]">
                            <div class="flex flex-col justify-center h-full w-full text-center text-2xl">
                            <div class="p-10">
                                <h2 class="text-3xl mb-5 font-bold w-full text-center"><span class="font-[cursive] text-4xl">Spécialité</span> de <span class="font-extrabold">BellaCiao<sub class="font-[fleur]">Coffee</sub></span></h2>
                                <p>Un shot d’énergie dans une petite tasse !</p>
                                    <p>Besoin d’un boost ? Notre expresso est là pour ça.</p>
                                        <p>Riche, corsé, plein de goût — c’est le carburant officiel de nos clients pressés mais stylés. Viens le tester, tu vas kiffer.</p>
                            </div>
                                </div>
                        </div>
                    <div class="w-[40%] rounded"><img class=" w-3/4 rounded " src="../../public/image/Spécialité.png" alt=""></div>
                </section>
            

            <div class="flex flex-col items-center">
                <section class="flex flex-wrap justify-center">
                    <h2 class="w-full text-3xl font-extrabold p-10" id="entrees">Entrées</h2>

                    <div class="flex justify-center flex-wrap w-full shadow-lg">
                        <div v-for="(met, index) in menus.entrees" :keys="index" class="w-[20%] m-5 shadow-lg ">
                                    <div class="relative group overflow-hidden h-fit w-fit rounded-t-2xl">
                                        <img class="rounded-t-2xl object-cover transform transition-transform duration-500 group-hover:scale-110" :src="met.src" alt="">
                                    <button @click="commandeFunction(met)" class="absolute inset-0  bg-black/50 text-amber-50 text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300"><span class="cursor-pointer w-fit h-fit px-1 py-2 rounded-lg text-shadow-lg shadow-lg bg-[#d6903b]/50 hover:bg-[#d6903b] ">Ajouter aux commandes</span></button>
                                </div>
                                    <div class="bg-gray-900 rounded-b-2xl h-[4em] text-center text-amber-50 text-[80%]" >
                                        <p>{{ met.nom }}</p>
                                        <p>{{ met.prix }}</p>
                                    </div>
                        </div>
                    </div>
                  
                    
                </section>

                <section class="flex flex-wrap justify-center">
                    <h2 class="w-full text-3xl font-extrabold p-10" id="entrees">Plats principaux</h2>

                    <div class="flex justify-center flex-wrap w-full shadow-lg">
                        <div v-for="(met, index) in menus.platPrincipaux" :keys="index" class="w-[20%] m-5 shadow-lg ">
                                    <div class="relative group overflow-hidden h-fit w-fit rounded-t-2xl">
                                        <img class="rounded-t-2xl object-cover transform transition-transform duration-500 group-hover:scale-110" :src="met.src" alt="">
                                    <button @click="commandeFunction(met)" class="absolute inset-0  bg-black/50 text-amber-50 text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300"><span class="cursor-pointer w-fit h-fit px-1 py-2 rounded-lg text-shadow-lg shadow-lg bg-[#d6903b]/50 hover:bg-[#d6903b] ">Ajouter aux commandes</span></button>
                                </div>
                                    <div class="bg-gray-900 rounded-b-2xl h-[4em] text-center text-amber-50 text-[80%]" >
                                        <p>{{ met.nom }}</p>
                                        <p>{{ met.prix }}</p>
                                    </div>
                        </div>
                    </div>
                  
                    
                </section>

                <section class="flex flex-wrap justify-center">
                    <h2 class="w-full text-3xl font-extrabold p-10" id="entrees">Boissons</h2>

                    <div class="flex justify-center flex-wrap w-full shadow-lg">
                        <div v-for="(met, index) in menus.boissons" :keys="index" class="w-[20%] m-5 shadow-lg ">
                                    <div class="relative group overflow-hidden h-fit w-fit rounded-t-2xl">
                                        <img class="rounded-t-2xl object-cover transform transition-transform duration-500 group-hover:scale-110" :src="met.src" alt="">
                                    <button @click="commandeFunction(met)" class="absolute inset-0  bg-black/50 text-amber-50 text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300"><span class="cursor-pointer w-fit h-fit px-1 py-2 rounded-lg text-shadow-lg shadow-lg bg-[#d6903b]/50 hover:bg-[#d6903b] ">Ajouter aux commandes</span></button>
                                </div>
                                    <div class="bg-gray-900 rounded-b-2xl h-[4em] text-center text-amber-50 text-[80%]" >
                                        <p>{{ met.nom }}</p>
                                        <p>{{ met.prix }}</p>
                                    </div>
                        </div>
                    </div>
                  
                    
                </section>


                <section class="flex flex-wrap justify-center">
                    <h2 class="w-full text-3xl font-extrabold p-10" id="entrees">Desserts</h2>

                    <div class="flex justify-center flex-wrap w-full shadow-lg">
                        <div v-for="(met, index) in menus.desserts" :keys="index" class="w-[20%] m-5 shadow-lg ">
                                    <div class="relative group overflow-hidden h-fit w-fit rounded-t-2xl">
                                        <img class="rounded-t-2xl object-cover transform transition-transform duration-500 group-hover:scale-110" :src="met.src" alt="">
                                    <button @click="commandeFunction(met)" class="absolute inset-0  bg-black/50 text-amber-50 text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300"><span class="cursor-pointer w-fit h-fit px-1 py-2 rounded-lg text-shadow-lg shadow-lg bg-[#d6903b]/50 hover:bg-[#d6903b] ">Ajouter aux commandes</span></button>
                                </div>
                                    <div class="bg-gray-900 rounded-b-2xl h-[4em] text-center text-amber-50 text-[80%]" >
                                        <p>{{ met.nom }}</p>
                                        <p>{{ met.prix }}</p>
                                    </div>
                        </div>
                    </div>
                  
                    
                </section>
      
            </div>
        </section>
    
</template>

<style scoped></style>