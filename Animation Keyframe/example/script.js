

let div = document.querySelector('.box');

div.addEventListener('click',() =>{
    if( div.style.animationPlayState  === 'paused'){
        div.style.animationPlayState  = 'running';
        return;
    }
    div.style.animationPlayState  = 'paused';
})