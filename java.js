const respuestas = [
"No" , "Si" , "Puede ser" , "Ni en pedo" , "De una" , "Capaz" , "Pregunta mañana" , "Obvio" , "Preguntale al vecino" , "Que boludez estas preguntando"  , "Agarra la pala" , "Pregunta de nuevo" ];


function consultar() {
    
    const preguntaUsuario = document.getElementById("pregunta").value;
    
    
    if (preguntaUsuario.trim() === "") { //.trim es para validar texto
        alert("texto");
        return;
    }
    
    const indice = Math.floor(Math.random() * respuestas.length);
    
    const respuestaAleatoria = respuestas[indice];
    
    // Mostrar en pantalla abajo del botón
    const salida = document.getElementById("salida");
    salida.textContent = "Respuesta: " + respuestaAleatoria;
};






















