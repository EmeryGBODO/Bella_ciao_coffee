<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route=useRoute()



</script>

<template>
    <div class="">
        <div class="flex justify-between items-center px-10 cursor-pointer ">
            <div>

                <h1 class="font-bold text-4xl text-gray-100 mb-5 flex items-center  ">BellaCia<svg
                        class="relative top-1 right-0.3 bg-gray-300 rounded-[50%]" xmlns="http://www.w3.org/2000/svg"
                        width="25" height="25" viewBox="0 0 32 32">
                        <circle x="5px" y="5px" r="13px" fill="none" class="stroke-amber-500 " />
                        <path fill="#9f2d00"
                            d="M13.114 5.728c.025.153-.051.28-.306.408a3.46 3.46 0 0 0-1.63-.229c-.637.051-1.172.255-1.1.688c.1.433.713.688 1.808.586c2.674-.229 2.649-2.038 6.571-2.394c3.056-.28 4.763.662 4.992 1.808c.178.891-.56 1.757-2.776 1.936c-1.961.178-3.107-.357-3.209-.891c-.051-.28.1-.688 1.044-.79c.1.433.637.891 1.91.764C21.341 7.536 22.1 7.2 22 6.7c-.1-.535-1.07-.84-2.6-.713c-3.107.28-3.871 1.987-6.52 2.216c-1.88.173-3.408-.514-3.612-1.533c-.076-.382-.076-1.273 1.91-1.452c1.019-.076 1.834.1 1.936.509ZM3.181 16.374A5.28 5.28 0 0 0 2.01 19.99a4.2 4.2 0 0 0 1.655 3.056a4 4 0 0 0 3.362.79a11 11 0 0 0 1.5-.484a4.24 4.24 0 0 1-2.751-1.019a4.13 4.13 0 0 1-1.732-2.827a3.8 3.8 0 0 1 .614-3.006A3.98 3.98 0 0 1 7.409 15a4.8 4.8 0 0 1 3.209.942a7 7 0 0 0-.866-.866a4.1 4.1 0 0 0-3.464-.688a5.2 5.2 0 0 0-3.107 1.987Zm13.652-5.884A41 41 0 0 1 8.5 9.7c-2.263-.56-3.46-1.171-3.46-1.96c0-.331.153-.611.611-.942c-1.426.56-2.19 1.019-2.19 1.732c.076.79 1.35 1.579 3.948 2.19a39.4 39.4 0 0 0 9.347.942a39 39 0 0 0 9.344-.942c2.6-.611 3.846-1.426 3.846-2.19c0-.56-.56-1.1-1.579-1.5a.86.86 0 0 1 .408.688c0 .79-1.172 1.426-3.54 1.961a39.3 39.3 0 0 1-8.402.811m9.373 2.19a42.3 42.3 0 0 1-9.347.942a44 44 0 0 1-9.424-.942c-2.19-.56-3.362-1.172-3.769-1.808a23.2 23.2 0 0 0 2.6 7.641c.942 1.426 1.885 2.674 2.827 4.024a10 10 0 0 1 .866 2.369a4.56 4.56 0 0 0 2.6 1.732a10.6 10.6 0 0 0 4.177.611h.153a11.8 11.8 0 0 0 4.3-.611a4.87 4.87 0 0 0 2.521-1.732h.076a9.6 9.6 0 0 1 .79-2.369c.942-1.35 1.885-2.6 2.827-4.024A24.6 24.6 0 0 0 30 10.872c-.509.713-1.681 1.328-3.795 1.809Z" />
                    </svg><sub class="font-[fleur] font-medium relative right-1.4 top-3 bg-gray-900">Coffee</sub></h1>
            </div>
            <ul class="flex gap-20">
                <li><router-link :to="{ name: 'home' }"
                        class="font-bold text-white hover:underline decoration-3 decoration-[#d6903b]"
                        :class="[route.name==='home' ? 'underline decoration-3 decoration-[#d6903b]':0]">Acceuil</router-link>
                </li>
                <li><router-link :to="{ name: 'menu' }" class="font-bold text-white hover:underline decoration-3 decoration-[#d6903b]" :class="[route.name==='menu' ? 'underline decoration-3 decoration-[#d6903b]':0,'transition-all duration-300']">Nos menus</router-link></li>
                <li><router-link :to="{ name: 'reservation' }" class="font-bold text-white hover:underline decoration-3 decoration-[#d6903b]" :class="[route.name==='reservation' ? 'underline decoration-3 decoration-[#d6903b]':0]">Réservation</router-link></li>
                <li><router-link :to="{ name: 'contact' }" class="font-bold text-white hover:underline decoration-3 decoration-[#d6903b]" :class="[route.name==='contact' ? 'underline decoration-3 decoration-[#d6903b]':0]">Contact</router-link></li>
                <li><router-link :to="{ name: 'about' }" class="font-bold text-white hover:underline decoration-3 decoration-[#d6903b]" :class="[route.name==='about' ? 'underline decoration-3 decoration-[#d6903b]':0]">A-propos</router-link></li>
                
                <li>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                        <rect width="24" height="24" fill="none" />
                        <path fill="#fff"
                            d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5A6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14" />
                    </svg>
                </li>
            </ul>

        </div>

    </div>
</template>

<style scoped></style>