const cajita = document.getElementById("cajita");


const boton = document.createElement("button");
boton.textContent = "Nuevo usuario";

cajita.appendChild(boton);

async function usuarioAleatorio() {
    try {
        const peticion = await fetch("https://randomuser.me/api/");
        const respuesta = await peticion.json();

        const usuario = respuesta.results[0];

        
        const infoVieja = document.querySelector(".usuario");

        if (infoVieja) {
            infoVieja.remove();
        }

        
        const contenedor = document.createElement("div");
        contenedor.className = "usuario";

        
        const foto = document.createElement("img");
        foto.src = usuario.picture.large;

        
        const nombre = document.createElement("h2");
        nombre.textContent =
            usuario.name.first + " " + usuario.name.last;

        
        const correo = document.createElement("p");
        correo.textContent =
            "Correo: " + usuario.email;

        
        const pais = document.createElement("p");
        pais.textContent =
            "País: " + usuario.location.country;

        
        contenedor.appendChild(foto);
        contenedor.appendChild(nombre);
        contenedor.appendChild(correo);
        contenedor.appendChild(pais);

        
        cajita.insertBefore(contenedor, boton);

    } catch (error) {
        console.log("La conexión no funcionó");
    }
}


usuarioAleatorio();


boton.addEventListener("click", usuarioAleatorio);