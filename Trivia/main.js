const url = 'https://restcountries.com/v3.1/all?fields=flag,name';
let preguntas = 10;
let aciertos  = 0;
let data = [];

const container = document.querySelector('.container'); 
const puntos = document.querySelector('#puntos');
const paisElemento = document.createElement('h2');

fetch(url) 
    .then(response => response.json()) // convierte la respuesta a JSON
    .then(paises => { 
        data = paises; // guarda los datos en la variable data
        mezclar(data); // mezcla los datos
        nuevaRonda(); // inicia la primera ronda
    })
    .catch(() => {
        container.textContent = "error al cargar las banderas :("; // esto por si hubo un error en el fetch
    });

    function handleClick(event) {
        const boton = event.target; // obtiene el botón que fue clickeado
        preguntas--; // resta el numero de preguntas

        const botones = document.getElementsByTagName('button'); // obtiene todos los botones
        for(let i = 0; i < 4; i++){ // este for lo que hace es desactivar los botones despues de que se clickea uno
            botones[i].disabled = true; 
        }
       
        if(boton.dataset.pais.toLowerCase() === paisElemento.textContent.toLowerCase()){ // compara la respuesta con el pais correcto
            boton.style.backgroundColor = 'green'; // si acierta el boton se pinta de verde
            aciertos++; // suma un acierto
        } else {
            boton.style.backgroundColor = 'red'; // si falla se pinta de rojo
        }

         puntos.textContent = `Puntaje: ${aciertos}/10 | Restantes: ${preguntas}`; // actualiza el puntaje en el HTML

        if(preguntas > 0){
            setTimeout(nuevaRonda, 1000); // inicia una nueva ronda despues de 1 segundo
        } else {
            setTimeout(finalizarJuego, 1000); // finaliza el juego despues de 1 segundo
        }


    }

    function nuevaRonda() {
        mezclar(data); // mezcla los datos nuevamente

        const opciones = data.slice(0, 4); // toma los primeros 4 paises como opciones
        const paisCorrecto = opciones[Math.floor(Math.random() * 4)]; // selecciona uno de los 4 paises como el correcto

        paisElemento.textContent = paisCorrecto.name.common; // muestra el nombre del pais correcto
        container.before(paisElemento); // agrega el elemento del pais antes del contenedor
        container.innerHTML = ''; // limpia el contenedor

        for(i=0; i < 4; i++){
            const button = document.createElement('button'); // crea un boton para cada opcion
            button.textContent = opciones[i].flag; // deberia mostrar la bandera cosa que no hace no se porque
            button.dataset.pais = opciones[i].name.common; // guarda el nombre del pais en un atributo data
            button.onclick = handleClick; // asigna la funcion handleClick al evento onclick
            container.append(button); // agrega el boton al contenedor
        }
    }


    function finalizarJuego(){
        container.innerHTML = ""; // limpia el contenedor
        paisElemento.textContent = "Juego terminado!"; 
        const resumen = document.createElement('p'); // crea un parrafo para mostrar el resumen
        resumen.textContent = `Obtuviste ${aciertos} de 10 aciertos.`; // muestra el puntaje final
        container.append(resumen); // agrega el resumen al contenedor
    }


    function mezclar(array) { // funcion para mezclar un array (algoritmo de Fisher-Yates)
        for(let i = array.length - 1; i > 0; i--){  // recorre el array desde el final hasta el principio
            const j = Math.floor(Math.random() * (i + 1)); // selecciona un indice aleatorio
            [array[i], array[j]] = [array[j], array[i]]; // intercambia los elementos en los indices i y j
        }
    }

    
