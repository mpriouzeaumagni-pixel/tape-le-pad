// Tape le pad — écris ton code ici.
const lecture = document.querySelector("#lecture");
lecture.textContent = "Prêt";
lecture.style.color = "red";

const $padList = document.querySelectorAll(".pad")

function declancherSon(event){
    const clickedElement = event.currentTarget;

    const soundType = clickedElement.getAttribute("data-son");

    const soundName = "son" + "-" + soundType ;

    console.log(soundName)

    const audioElement = document.getElementById(soundName) ;

    audioElement.play();
}

$padList.forEach((pad)=>{
    pad.addEventListener("click", declancherSon )
})

