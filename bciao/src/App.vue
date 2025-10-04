<script setup>

import { useRoute } from 'vue-router';
import AboutView from './views/AboutView.vue';
import ContactView from './views/ContactView.vue';
import HomeView from './views/HomeView.vue';
import { computed } from 'vue';
import { RouterView } from 'vue-router';
import DefaultLayout from './views/DefaultLayout.vue';
import Layouts from './views/Layouts.vue';

const route=useRoute()
const layout=computed(()=>{
  return route.meta.layout==='DefaultLayout' ?DefaultLayout:route.meta.layout==='Layouts'?Layouts:0
})
</script>

<template>
  <div>
   <component :is='layout'>
    <RouterView :key="$route.fullPath"/>
   </component>
    
           
            
 
  </div>
</template>

<style scoped>

</style>
