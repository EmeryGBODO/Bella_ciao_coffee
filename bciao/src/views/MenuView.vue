<script setup>
import { ref } from 'vue';
import Menus from '@/components/Menus.vue';
import ModaleCommande from '@/components/ModaleCommande.vue';
import { useMenuStore } from '@/stores/counter';

const menus=useMenuStore()
const food=ref(null)
const tabCommande=ref([])

// function emitFunction(msg){
//     if(food.nombre==false){food.nombre=ref(0);}
//     food.nombre.value++;
//     food.value=msg 
    
//     menus.tabCommande.push(food.value)
// }

function emitFunction(msg){
    
    if(menus.tabCommande.some((el)=> el == msg))
    {
       msg.nombre++

    }
    else{
        msg.nombre=1 
        menus.tabCommande.push(msg)
    }
   
    
}

</script>

<template>
    <div>
        <!-- <ModaleCommande class="sticky" :food="food" :nombrecommande="nombreCommande" :tabCommande="tabCommande"/> -->
        <Menus @food="(msg)=>emitFunction(msg)"/>
    </div>
</template>

<style scoped>

</style>