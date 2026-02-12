import { defineStore } from 'pinia'

export const useBouquetStore = defineStore('bouquet', {
    state: () => {
        const saved = localStorage.getItem('kawaii-bouquet')
        return saved ? JSON.parse(saved) : {
            selectedVase: { id: 1, name: 'Pixel Pink', type: 'classic' },
            addedFlowers: [],
            addedPets: [],
            message: ""
        }
    },
    actions: {
        saveToLocal() {
            localStorage.setItem('kawaii-bouquet', JSON.stringify(this.$state))
        },
        setVase(vase) {
            this.selectedVase = vase
            this.saveToLocal()
        },
        addPet(petType) {
            const left = 10 + Math.random() * 80
            const bottom = 5 + Math.random() * 15

            this.addedPets.push({
                id: Date.now(),
                type: petType.type,
                color: petType.color || 'white',
                style: {
                    left: `${left}%`,
                    bottom: `${bottom}%`,
                    width: '60px',
                    height: '60px',
                    zIndex: 50
                }
            })
            this.saveToLocal()
        },
        addFlower(flowerType) {
            const left = 50 + (Math.random() - 0.5) * 12
            const bottom = 42 + Math.random() * 38
            const rotate = -40 + Math.random() * 80
            const scale = 0.6 + Math.random() * 0.4

            this.addedFlowers.push({
                id: Date.now(),
                type: flowerType.type,
                color: flowerType.color,
                style: {
                    left: `${left}%`,
                    bottom: `${bottom}%`,
                    transform: `rotate(${rotate}deg) translateX(-50%) scale(${scale})`,
                    zIndex: Math.floor(Math.random() * 10),
                }
            })
            this.saveToLocal()
        },
        removeFlower(id) {
            this.addedFlowers = this.addedFlowers.filter(f => f.id !== id)
            this.saveToLocal()
        },
        removePet(id) {
            this.addedPets = this.addedPets.filter(p => p.id !== id)
            this.saveToLocal()
        },
        updateFlowerPosition(id, left, bottom) {
            const flower = this.addedFlowers.find(f => f.id === id)
            if (flower) {
                flower.style.left = typeof left === 'string' ? left : `${left}%`
                flower.style.bottom = typeof bottom === 'string' ? bottom : `${bottom}%`
                this.saveToLocal()
            }
        },
        updatePetPosition(id, left, bottom) {
            const pet = this.addedPets.find(p => p.id === id)
            if (pet) {
                pet.style.left = typeof left === 'string' ? left : `${left}%`
                pet.style.bottom = typeof bottom === 'string' ? bottom : `${bottom}%`
                this.saveToLocal()
            }
        },
        generatePoem() {
            const poems = [
                "Ton sourire est plus éclatant que mille fleurs de cerisier. ✨🌸 Je t'aime plus que les pixels !",
                "Dans ce jardin virtuel, c'est toi la plus belle des fleurs. (｡♥‿♥｡) 💖",
                "Un bouquet de tendresse pour illuminer ta journée. ✨ Tu es ma personne préférée !",
                "Mon amour pour toi est infini comme le ciel bleu. ☁️💙 Stay cute, senpai!",
                "Petit mot doux pour une personne d'une infinie gentillesse. 🌸✨",
                "Même en 8-bit, mon cœur ne bat que pour toi. 🎮💕 I love you forever!",
                "Des bisous, des fleurs et beaucoup de bonheur. 🍬🌷 Bisous magiques !",
                "Tu es le 'pixel' qui manquait à mon image. ✨💖 (◕‿◕✿)"
            ]
            this.message = poems[Math.floor(Math.random() * poems.length)]
            this.saveToLocal()
        },
        resetBouquet() {
            this.addedFlowers = []
            this.addedPets = []
            this.message = ""
            this.saveToLocal()
        }
    }
})
