import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useMenuStore = defineStore('counter', () => {

  const tabCommande=ref([])
  const nombreCommande=computed(()=>{
    let n= tabCommande.value.length
    return n
  })
  const galerie = ref([
    {
      id: 0,
      src: import.meta.env.BASE_URL + 'image/galerie/g1.jpg'
    },

    {
      id: 1,
      src: import.meta.env.BASE_URL + 'image/galerie/g2.jpg'
    },
    
    {
      id: 2,
      src: import.meta.env.BASE_URL + 'image/galerie/g3.jpg'
    },

    {
      id: 3,
      src: import.meta.env.BASE_URL + 'image/galerie/g6.jpg'
    },

    {
      id: 4,
      src: import.meta.env.BASE_URL + 'image/galerie/g6.jpg'
    },
    {
      id: 5,
      src: import.meta.env.BASE_URL + 'image/galerie/g4.jpg'
    },

    {
      id: 6,
      src: import.meta.env.BASE_URL + 'image/galerie/g5.jpg'
    }
  ])

  const temoignage = ref([
    {
      text: "C'est l'un des meilleurs cafétéria que j'ai visités. Tout était excellent. Le caffé était servie de  manière très créative. Je le recommanderais à tous.",
      auteur: '-ALEX MURPHY'
    },
    {
      text: "C'est l'un des meilleurs cafétéria que j'ai visités. Tout était excellent. Le caffé était servie de  manière très créative. Je le recommanderais à tous.",
      auteur: '-JULIA SMITH'
    },
    {
      text: "C'est l'un des meilleurs cafétéria que j'ai visités. Tout était excellent. Le caffé était servie de  manière très créative. Je le recommanderais à tous.",
      auteur: '-JOHN DOE'
    },
  ])

  const entrees = ref([
    {
      nom: 'Salade fraîcheur (crudités + œuf dur)',
      prix: 1200,
      src: import.meta.env.BASE_URL + 'image/Salade fraîcheur (crudités + œuf dur).png'
    },

    {
      nom: 'Soupe du jour (légumes de saison)',
      prix: 1200,
      src: import.meta.env.BASE_URL + 'image/soupe-du-jour.png'
    },

    {
      nom: 'Nems aux légumes (3 pièces)', prix: 1200,
      src: import.meta.env.BASE_URL + 'image/nemsAuLegume.png'
    },

    {
      nom: 'frites',
      prix: 1200,
      src: import.meta.env.BASE_URL + 'image/frites.png'
    },
  ])

  const platPrincipaux = ref([
    {
      nom: 'Riz + Sauce tomate + Poulet braisé',
      prix: 1200,
      src: import.meta.env.BASE_URL + 'image/Riz + Sauce tomate + Poulet braisé.png'

    },

    {
      nom: 'Attiéké + poisson frit + crudités',
      prix: 1200,
      src: import.meta.env.BASE_URL + 'image/Attiéké + poisson frit + crudités.png'
    },

    {
      nom: "Sandwich chaud ", prix: 1200, src: import.meta.env.BASE_URL + 'image/Sandwich.png'
    },
    {
      type: 'image',
      nom: "Burger maison + frites",
      prix: 1200,
      src: import.meta.env.BASE_URL + 'image/Burger maison + frites.png',
      srcSlide: import.meta.env.BASE_URL + 'image/caféExpresso.png',
    }
  ])

  const boissons = ref([
    {
      nom: "Jus naturel (bissap, gingembre, ananas...)", prix: 1000,
      src: import.meta.env.BASE_URL + 'image/Jus naturel (bissap, gingembre, ananas...).png'
    },
    {
      nom: "Eau minérale (50cl)",
      prix: 1000,
      src: import.meta.env.BASE_URL + 'image/eau.png'
    },
    {
      nom: "Soda (Coca, Fanta, Sprite)",
      prix: 1000,
      src: import.meta.env.BASE_URL + 'image/Soda (Coca, Fanta, Sprite).png'
    },
    {
      type: 'image',
      nom: "Café expresso",
      prix: 1000,
      src: import.meta.env.BASE_URL + 'image/café-expresso.png',
      srcSlide: import.meta.env.BASE_URL + 'image/BurgerMaisonFrites.png',
    },

  ])

  const desserts = ref([
    {
      nom: "Yaourt maison",
      prix: 500,
      src: import.meta.env.BASE_URL + 'image/Yaourt maison.png'

    },
    {
      nom: "Salade de fruits frais",
      prix: 500,
      src: import.meta.env.BASE_URL + 'image/Salade de fruits frais.png'

    },
    {
      type: 'image',
      nom: "Crêpe au chocolat",
      prix: 500,
      src: import.meta.env.BASE_URL + 'image/Crêpe au chocolat.png',
      srcSlide: import.meta.env.BASE_URL + 'image/CrêpeChocolat.png',

    },
    {
      nom: "Gâteau du jour (moelleux ou cake)",
      prix: 500,
      src: import.meta.env.BASE_URL + 'image/Gâteau du jour (moelleux ou cake).png'
    }
  ])

  return {nombreCommande, tabCommande, galerie, temoignage, entrees, platPrincipaux, boissons, desserts }
})
