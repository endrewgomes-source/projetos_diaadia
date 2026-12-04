let ligar = document.getElementById('turnOn')
let desligar = document.getElementById('turnOff')
let lampadaImg = document.getElementById('lamp')
let statusQuebrado = "false"
function ligarLuz(){
    if(statusQuebrado === "false"){
        lampadaImg.src = 'ligada.jpg'
    }
}

function apagarLuz(){
    if(statusQuebrado === "false"){
        lampadaImg.src = 'desligada.jpg'
    }
}
function quebrar(){
    lampadaImg.src = 'quebrada.jpg'
    statusQuebrado = "true"
}
ligar.addEventListener("click",ligarLuz)
desligar.addEventListener("click",apagarLuz)
lampadaImg.addEventListener("mouseover",ligarLuz)
lampadaImg.addEventListener("mouseleave",apagarLuz)
lampadaImg.addEventListener("dblclick",quebrar)