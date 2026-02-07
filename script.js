let thankyoubtn = document.querySelector(".thankyou")
thankyoubtn.addEventListener("mouseenter",()=>{
    thankyoubtn.style.opacity = "0"
    thankyoubtn.style.transition = "all .3s ease-out"
    setTimeout(() => {
        thankyoubtn.style.cursor = "default"
    }, .6*1000);


})

thankyoubtn.addEventListener("mouseleave",()=>{
    thankyoubtn.style.opacity = "1"
    thankyoubtn.style.transition = "all 2s ease-out"
    setTimeout(() => {
        thankyoubtn.style.cursor = "pointer"
    }, 1*1000);

})


// Yes Event
let yesbtn = document.querySelector(".yes")
let gifSec = document.querySelector(".gifSection")
let questionSec = document.querySelector(".question")
let btnSec = document.querySelector(".buttonSection")

yesbtn.addEventListener("click",()=>{
    gifSec.style.backgroundImage = "url('https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExYjd5YzNpMnV4Mmt3NDZnaTNmb2RvMmlqdWtlb2g3cWpicjI1Z3dlNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/25688FI5AUUVf04upZ/giphy.gif')"
    // questionSec.style.display = "None"
    questionSec.textContent = "YOU'RE MY LIFE JAANU 💖"
    btnSec.style.display = "None"

})

// ThankYou in diffLanguages:
let thankyou = [
  "Thank You 💔",
  "Gracias 💔",
  "Merci 💔",
  "Danke 💔",
  "Grazie 💔",
  "Obrigado 💔",
  "Asante 💔",
  "Salamat 💔",
  "Arigato 💔",
  "Shukriya 💔"
];

function changeLanguages() {
    setInterval(()=>{
        let random = Math.floor(Math.random()*10)
        thankyoubtn.textContent = thankyou[random]
    },3000)
}
changeLanguages()