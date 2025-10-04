<script setup>
import { ref } from 'vue';
import { useMenuStore } from '@/stores/counter';
const menu=useMenuStore()
const currentTemoignage=ref(0)

function prevSlide() {
  positionSlide.value = (positionSlide.value - 1 + slides.value.length) % slides.value.length
}
function nextSlide() {
  positionSlide.value = (positionSlide.value + 1) % slides.value.length
}
function goToSlide(index) {
  currentTemoignage.value = index
}
</script>

<template>
    <div class="bg-gray-900 text-white pt-10 pb-1 p-8">
        <div class="flex flex-wrap">
            <section class=" w-1/3 h-full flex flex-col text-center pt-15 gap-2">
                <h2 class="font-bold text-2xl mb-5 ">BellaCiao<sub class="font-[fleur] font-medium">Coffee</sub></h2>

                <h3 class="font-bold pb-0">Adresse:</h3>
                <p class="text-gray-400">Apkapka</p>
                <h3 class="font-bold">Téléphone:</h3>
                <p class="text-gray-400"> +229 01 475 215 32 </p>
                <h3 class="font-bold">E-mail:</h3>
                <p class="text-gray-400"> bellaciao@gmail.com </p>
            </section>

            <section class=" w-1/3 flex flex-col  items-center mt-15">
                <h3 class="font-bold text-xl">Témoignage</h3>
                <div v-for="(temoignage, index) in menu.temoignage" :keys="index">
                    <div class="mx-10" v-show="currentTemoignage==index">
                        <p>
                           {{ temoignage.text }}
                        </p>
                        <h3 class="font-bold">{{ temoignage.auteur }}</h3>
                    </div>
                </div>
                <span class="w-fit flex gap-1 items-center">
                      <button v-for="(temoignage, index) in menu.temoignage" :key="index" class="w-3 h-3 rounded-full"
                        :class="[currentTemoignage === index ? 'bg-white' : 'bg-gray-400']" @click="goToSlide(index)"></button>
                    </span>
            </section>

            <section class="w-1/3">
                <h3 class="font-bold text-center text-xl mt-5">Contactez-nous</h3>
                <form action="" class="text-center flex flex-col gap-5 mt-10">
                    <div><input type="text" placeholder="Nom"
                            class="h-10 w-2/3 border-1 border-solid border-orange-900"></div>
                    <div><input type="email" placeholder="Email"
                            class="h-10 w-2/3 border-1 border-solid border-orange-900"></div>
                    <div><textarea name="" id="" placeholder="Message"
                            class="h-25 w-2/3 border-1 border-solid border-orange-900"></textarea></div>
                    <div><button class="bg-orange-900 text-xl pl-2 pr-2 pb-2 pt-2">Envoyez</button></div>
                </form>
            </section>
        </div>
        <div class="flex gap-2 justify-center">
            <!-- Logo de Facebook -->
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <path fill="currentColor"
                        d="M8.5 6a6 6 0 0 1 6-6H19v6h-3a1.5 1.5 0 0 0-1.5 1.5V9h4.78l-1.5 6H14.5v9h-6v-9H4.25V9H8.5z" />
                </svg>
            </div>
            <!-- Logo de Twitter -->
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
                    <path fill="currentColor"
                        d="M11.548 25.752c9.056 0 14.01-7.503 14.01-14.01c0-.213 0-.425-.015-.636A10 10 0 0 0 28 8.556a9.8 9.8 0 0 1-2.828.776a4.94 4.94 0 0 0 2.164-2.724a9.9 9.9 0 0 1-3.126 1.195a4.929 4.929 0 0 0-8.392 4.491A13.98 13.98 0 0 1 5.67 7.15a4.93 4.93 0 0 0 1.525 6.573a4.9 4.9 0 0 1-2.235-.617v.063a4.926 4.926 0 0 0 3.95 4.827a4.9 4.9 0 0 1-2.223.084a4.93 4.93 0 0 0 4.6 3.42A9.88 9.88 0 0 1 4 23.54a13.94 13.94 0 0 0 7.547 2.209" />
                </svg>
            </div>
            <!-- Logo de Google -->
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 56 56">
                    <path fill="currentColor" fill-rule="evenodd"
                        d="M28.458 5c6.167 0 11.346 2.2 15.368 5.804l.323.295l-6.62 6.464c-1.695-1.59-4.666-3.493-9.07-3.493c-6.204 0-11.47 4.093-13.372 9.749c-.47 1.46-.756 3.023-.756 4.64c0 1.615.287 3.18.782 4.639c1.877 5.656 7.142 9.748 13.345 9.748c3.347 0 5.928-.886 7.881-2.176l.251-.17l.307-.222c2.813-2.108 4.144-5.084 4.46-7.169l.03-.22h-12.93v-8.705h22.025c.339 1.46.495 2.867.495 4.795c0 7.142-2.554 13.163-6.985 17.255c-3.884 3.597-9.201 5.682-15.535 5.682c-9.031 0-16.85-5.102-20.772-12.57l-.184-.358l-.222-.457A23.45 23.45 0 0 1 5 28.458c0-3.6.827-7.01 2.28-10.073l.222-.457l.184-.357C11.608 10.1 19.426 5 28.458 5" />
                </svg>
            </div>
            <!-- Logo de Whatsapp -->
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 512 512">
                    <path fill="currentColor" fill-rule="evenodd"
                        d="M414.73 97.1A222.14 222.14 0 0 0 256.94 32C134 32 33.92 131.58 33.87 254a220.6 220.6 0 0 0 29.78 111L32 480l118.25-30.87a223.6 223.6 0 0 0 106.6 27h.09c122.93 0 223-99.59 223.06-222A220.18 220.18 0 0 0 414.73 97.1M256.94 438.66h-.08a185.75 185.75 0 0 1-94.36-25.72l-6.77-4l-70.17 18.32l18.73-68.09l-4.41-7A183.46 183.46 0 0 1 71.53 254c0-101.73 83.21-184.5 185.48-184.5a185 185 0 0 1 185.33 184.64c-.04 101.74-83.21 184.52-185.4 184.52m101.69-138.19c-5.57-2.78-33-16.2-38.08-18.05s-8.83-2.78-12.54 2.78s-14.4 18-17.65 21.75s-6.5 4.16-12.07 1.38s-23.54-8.63-44.83-27.53c-16.57-14.71-27.75-32.87-31-38.42s-.35-8.56 2.44-11.32c2.51-2.49 5.57-6.48 8.36-9.72s3.72-5.56 5.57-9.26s.93-6.94-.46-9.71s-12.54-30.08-17.18-41.19c-4.53-10.82-9.12-9.35-12.54-9.52c-3.25-.16-7-.2-10.69-.2a20.53 20.53 0 0 0-14.86 6.94c-5.11 5.56-19.51 19-19.51 46.28s20 53.68 22.76 57.38s39.3 59.73 95.21 83.76a323 323 0 0 0 31.78 11.68c13.35 4.22 25.5 3.63 35.1 2.2c10.71-1.59 33-13.42 37.63-26.38s4.64-24.06 3.25-26.37s-5.11-3.71-10.69-6.48" />
                </svg>
            </div>
        </div>
        <p class="text-gray-500 text-center pt-2">&copy;2025 Intense Cafeteria All Rigths Reserved Design by Threeg</p>
    </div>
</template>

<style scoped></style>