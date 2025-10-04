<script setup>
import { computed, ref } from 'vue';
import { useMenuStore } from '@/stores/counter';

const menus = useMenuStore()
// const props = defineProps({
//     food: Object,
//     met: Object
// })

const toggle=ref(false)
const prixTotale = ref(0)
prixTotale.value = computed(() => {
    let s = 0
    for (let i = 0; i < menus.tabCommande.length; i++) {

        s += (menus.tabCommande[i].prix * menus.tabCommande[i].nombre);
    }
    return s;
})


</script>

<template>
    <div class="overflow-y-auto max-h-screen w-[100vw] rounded-xl" >
        <div v-if="!toggle" class="flex justify-end items-center gap-[3%] w-[95vw] h-10 rounded-xl">     
            <p class="flex items-center">
                <span class="text-xl">{{ menus.nombreCommande }}</span> <span><svg xmlns="http://www.w3.org/2000/svg" width="31" height="24" viewBox="0 0 31 24"><rect width="31" height="24" fill="none"/><path fill="black" d="M19.478 22.099v-.091H13.75v.091l.001.045a1.9 1.9 0 1 1-3.802 0l.001-.047v-.089h-.653a1.22 1.22 0 0 1-1.192-.96l-.001-.008L4.287 2.967l-3.261-.543A1.221 1.221 0 0 1 1.43.017L1.424.016l4.081.68c.497.085.887.461.991.943l.001.008l.692 3.264l11.905.992a6.5 6.5 0 0 0-.112 1.186v.004q0 .604.103 1.179l-.006-.04a1.397 1.397 0 0 0-.951 1.601l-.001-.009l.719 5.19c.044.333.196.625.418.845c.202.201.479.327.786.33h.001q.103 0 .199-.019l-.007.001a1.39 1.39 0 0 0 1.013-1.605l.001.009l-.392-2.822a6.66 6.66 0 0 0 4.808 2.044q.065.002.128-.006l.093-.005l-.669 3.902a.41.41 0 0 1-.4.339H9.96l.327 1.547h14.157a1.221 1.221 0 0 1 .002 2.44H23.28v.091a1.9 1.9 0 1 1-3.802 0zm1.358 0a.539.539 0 1 0 1.07-.094v.003h-1.06a1 1 0 0 0-.008.091zm-9.528 0a.539.539 0 1 0 1.07-.094v.003h-1.061l-.007.089v.002zm3.867-13.875a1.39 1.39 0 0 0-1.013 1.605l-.001-.009l.719 5.19c.044.333.196.625.418.845c.202.201.479.327.786.33h.001q.102 0 .199-.019l-.007.001a1.39 1.39 0 0 0 1.013-1.605l.001.009l-.719-5.19a1.45 1.45 0 0 0-.418-.845a1.13 1.13 0 0 0-.786-.331h-.001q-.104 0-.201.02l.007-.001zm-3.966 0a1.387 1.387 0 0 0-1.014 1.609l-.001-.009l.719 5.19c.044.333.196.625.418.845c.202.201.479.327.786.33h.001q.102 0 .199-.019l-.007.001a1.39 1.39 0 0 0 1.014-1.605l.001.009l-.72-5.193a1.45 1.45 0 0 0-.418-.845a1.13 1.13 0 0 0-.786-.331H11.4q-.102 0-.198.019zm8.789-1.128a5.678 5.678 0 1 1 11.36.002a5.678 5.678 0 0 1-11.362-.003zm1.627 0a4.051 4.051 0 1 0 8.106 0a4.051 4.051 0 0 0-8.108-.001zm3.24 1.621v-.808h-.808a.814.814 0 0 1 0-1.628h.808v-.808a.814.814 0 0 1 1.628 0v.808h.808a.814.814 0 0 1 0 1.628h-.808v.807a.814.814 0 0 1-1.628 0z"/></svg></span> 
            </p>
            
            <button v-if="toggle == false" @click="toggle = !toggle" class="font-bold bg-orange-900 text-white shadow-lg rounded-lg px-3 py-1">Passer à la commande</button>
                
     </div>
     <div @click.self="toggle = false" v-if="toggle" class="bg-black/50 flex justify-center items-center">
        <div class="bg-white rounded-2xl p-6 shadow-lg max-w-md w-full relative animate-fade-in">
            <button @click="toggle=false" class="absolute top-2 right-3 px-2 bg-black/70 text-white flex justify-center items-center"><span class="h-fit w-fit">×</span></button>
                <div class="flex justify-center">
                    <table class="text-center w-[80%]">
                        <caption class="font-bold text-xl">Liste des commandes</caption>
                        <thead>
                            <tr class="border-b-1">
                                <th>Mets</th>
                                <th>Prix</th>
                                <th>Quantité</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tr v-for="(commande, index) in menus.tabCommande" :keys="index" class=" border-b-1 h-10">
                            <td>{{ commande.nom }}</td>
                            <td class="w-20">{{ commande.prix * commande.nombre }}f</td>
                            <td class="w-20"><input class="text-center w-[3em] border-1 border-black/50 rounded-xl" type="number" value="1" min="1"
                                    v-model.number="commande.nombre"></td>
                            <td><button @click="menus.tabCommande.splice(index, 1)">❌</button></td>
                        </tr>
                        <tfoot>
                            <tr class="h-10">
                                <th>Total</th>
                                <td>{{ prixTotale }}f</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
                <form class="w-full " action="">
                    <fieldset class="flex justify-center my-5">
                        <div class="w-[80%]">
                            <legend class="font-bold ">Nom</legend>
                            <div class="flex justify-between w-full">
                                <input class="border-2 w-[48%] h-10 bg-white border-black rounded text-black/50 focus:border-blue-600 focus:outline-none shadow-lg" type="text" placeholder="Prénom">
                                <input class="border-2 w-[48%] h-10 bg-white border-black rounded text-black/50 focus:border-blue-600 focus:outline-none" type="text"
                                    placeholder="Nom de famille">
                            </div>
                        </div>
                    </fieldset>
                    <fieldset class="flex justify-center my-15">
                        <div class="flex w-[80%] justify-between">
                            <legend class="font-bold">Email</legend>
                            <input class="w-[60%] h-10 bg-white border-2 border-black rounded text-black/50 focus:border-blue-600 focus:outline-none" type="email"
                                placeholder="exemple@exemple.com">
                        </div>
                    </fieldset>
                    <fieldset class="flex justify-center ">
                        <div class="flex justify-between w-[80%]">
                            <legend class="font-bold">Numéro de téléphone</legend>
                            <input class="w-[60%] h-10 bg-white border-2 border-black rounded text-black/50 focus:border-blue-600 focus:outline-none" type="tel"
                                placeholder="Ex: 01 00 00 00 00">
                        </div>
                    </fieldset>
                    <fieldset class="flex justify-center my-15">
                        <div class="w-[80%]">
                            <legend class="font-bold">Voulez-vous récupérer votre commande?</legend>
                            <div class="flex">
                                <input class="bg-white border-2 border-black rounded text-black/50 focus:border-blue-600 focus:outline-none" type="radio" name="choice" id="choice1">
                                <label for="choice">oui.</label>
                            </div>
                            <div class="flex">
                                <input class="bg-white border-2 border-black rounded text-black/50 focus:border-blue-600 focus:outline-none" type="radio" name="choice" id="choice2">
                                <label for="">Non, je demande une livraison.</label>
                            </div>
                        </div>
                    </fieldset>
                    <fieldset class="flex justify-center">
                        <div class="w-[80%]">
                            <legend class="font-bold">Date et heure de récupération</legend>
                            <div class="flex gap-5">
                                <input class="w-[55%] h-10 bg-white border-2 border-black rounded text-black/50 focus:border-blue-600 focus:outline-none" type="date">
                                <input class="w-[15%] h-10 bg-white border-2 border-black rounded text-black/50 focus:border-blue-600 focus:outline-none" type="time">
                            </div>
                        </div>
                    </fieldset>
                    <fieldset class="flex justify-center my-15">
                        <div class="w-[80%]">
                            <legend>Adresse de livraison</legend>
                            <input class="w-full h-10 bg-white border-2 border-black rounded text-black/50 focus:border-blue-600 focus:outline-none" type="text" placeholder="Numéro et rue">
                            <input class="my-7 w-full h-10 bg-white border-2 border-black rounded text-black/50 focus:border-blue-600 focus:outline-none"  type="text" placeholder="complément d'adresse">
                            <div class="flex justify-between">
                                <input class="w-[48%] h-10 bg-white border-2 border-black rounded text-black/50 focus:border-blue-600 focus:outline-none" type="text" placeholder="Ville">
                                <input class="w-[48%] h-10 bg-white border-2 border-black rounded text-black/50 focus:border-blue-600 focus:outline-none" type="text"
                                    placeholder="Etat/Région">
                            </div>
                            <input class="mt-7 w-full h-10 bg-white border-2 border-black rounded text-black/50 focus:border-blue-600 focus:outline-none" type="text" placeholder="Code Postal">
                        </div>
                    </fieldset>
                    <fieldset class="flex justify-center">
                        <div class="w-[80%]">
                            <legend class="text-xl">Commentaires</legend>
                            <textarea class="border-2 border-black rounded text-black/50 w-full h-50 bg-white focus:border-blue-600 focus:outline-none" name="" id=""></textarea>
                        </div>
                    </fieldset>
                    <div class="flex justify-center "><button class=" bg-amber-600 p-2 rounded text-white my-15">Commander Maintenant</button></div>
                </form>
         
     </div></div>
    </div>
</template>

<style scoped></style>