const textArea=document.querySelector('#tweet');
const listaTweets=document.querySelector('#lista-tweets');
const button=document.querySelector('form input[type=text]');
const formulario=document.querySelector('#formulario');
const divContenido=document.querySelector('#contenido');

let tweets=[];

eventListeners();

function eventListeners(){
    formulario.addEventListener('submit', agregarTweet);
    document.addEventListener('DOMContentLoaded',()=>{
        tweets=JSON.parse(localStorage.getItem('tweets')) || [];
        crearHTML();
    })
}

function agregarTweet(e){
    limpiarHTML(listaTweets);

    e.preventDefault();
    tweet=textArea.value;
    if(tweet===''){
        mostrarError('El tweet no puede ir vacío');
        return;
    }

    const tweetObj={
        id:Date.now(),
        texto:tweet
    }

    tweets=[...tweets,tweetObj];
    console.log(tweets);

    crearHTML();

    formulario.reset();
}

function mostrarError(mensaje){
    const parrafoError=document.createElement('p');
    parrafoError.textContent=mensaje;
    parrafoError.classList.add('error');
    divContenido.appendChild(parrafoError);

    setTimeout(()=>{
        parrafoError.remove();
    },3000);
}

function crearHTML(){
    if(tweets.length>0){
        tweets.forEach((tweet)=>{
            const btnEliminar=document.createElement('a');
            btnEliminar.classList.add('borrar-tweet');
            btnEliminar.textContent='X';
            btnEliminar.onclick=()=>{
                borrarTweet(tweet.id);
            }

            const li=document.createElement('li');
            li.textContent=tweet.texto;
            listaTweets.appendChild(li);
            li.appendChild(btnEliminar);
        });
    }
    sincronizarStorage();
}
function limpiarHTML(referencia){
    //referencia.innerHTML='';
    while(listaTweets.firstChild){
        listaTweets.removeChild(listaTweets.firstChild);
    }
}

function sincronizarStorage(){
    localStorage.setItem('tweets',JSON.stringify(tweets));
}

function borrarTweet(id){
    tweets=tweets.filter(tweet=>tweet.id!==id);
    limpiarHTML();
    crearHTML();
}