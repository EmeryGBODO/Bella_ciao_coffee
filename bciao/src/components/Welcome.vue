<script setup>




</script>

<template>
    <div class="flex mx-50 h-fit ">
    <div class="w-[50%] h-[60vh]  flex flex-col shadow-lg px-15 pb-10">
        <div class="h-fit">
            <div class="m-5 flex flex-col h-fit">
                <span class="text-[5em] font-[fleur] font-bold text-black/95 ">Bienvenue</span>
                <span class="text-[2.5em] font-[cursive] relative bottom-10">à BellaCiao Coffee</span>
            </div>
            <div class="text-[1.3em] relative bottom-10">
                <p>Bon appétit, sans attendre !</p>
                <p>Commandez vos plats préférés en ligne et<br>récupérez-les en un clin d’œil.</p>
                <p class="font-bold">Frais, Rapide, Délicieux.</p>
            </div>
        </div>
        <div class="flex justify-center"><button class="bg-orange-900 text-white  font-bold shadow-lg px-4 py-2 rounded " @click="$router.push('/menu')">Voir nos mets</button></div>
        
    </div>

    <div class="w-[50%] px-20">
<video src="../../public/image/videoWelcome.mp4" controls height="" class="h-[60vh] w-full bg-black/80"></video>
    </div>
    </div>
</template>

<style scoped>

</style>