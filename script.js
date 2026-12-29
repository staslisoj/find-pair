let cards = document.querySelectorAll(".card") // создаем массив в котором находится все дивы кард
let first_card 
let second_card 
let is_first_card_fliped = false
let wait = false
let attempts = 5
let game_over = false
console.log(cards)

cards.forEach(e=>e.addEventListener("click",flipCard))



function setOrder(){
    cards.forEach(e=>{
        let randomPosition = Math.floor(Math.random() * cards.length)
        e.style.order = randomPosition

    })
}
setOrder()

function flipCard(){
    if (game_over == true){
        return
    }
    if (wait == true){
        return
    }
    console.log(event.target)
    let target = event.target // target это тег img на который я нажал
    if (target.tagName == "DIV"){
        return
    }
    let card = target.parentElement // это див(.card) на который было нажатие
    
    card.classList.add("flip")

    if (is_first_card_fliped == false){
        first_card = card
        is_first_card_fliped = true
