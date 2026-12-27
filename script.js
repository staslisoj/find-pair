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
        console.log(first_card)
        return
    }
    if (first_card == card){
        return
    }
    second_card = card
    console.log(second_card)
    
    if (first_card.dataset.photo == second_card.dataset.photo){
        first_card.removeEventListener("click",flipCard)
        second_card.removeEventListener("click",flipCard)
        reset()
    }
    else{
        wait = true
        setTimeout(() => {
            first_card.classList.remove("flip")
            second_card.classList.remove("flip")
            reset()
        }, 1000);
        attempts--
        document.querySelector(".attempt").innerHTML=attempts
    }

    if(attempts == 0){
        game_over = true
    }
}



function reset(){
    first_card = null
    second_card = null
    is_first_card_fliped = false
    wait = false
}