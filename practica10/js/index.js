const persona = {
    nombre: "Homero",
    apellido: "Simpson",
    edad: 40,
    profesion: "Empleado de planta nuclear",
    foto: "https://shorturl.at/dOtak",
    direccion: {
        calle: "742 Evergreen Terrace",
        ciudad: "Springfield",
        estado: "Illinois"
    },
    hobbies: ["Comer donas", "Ver televisión", "Beber cerveza DUFF"]
};

let foto = document.getElementById("foto");
foto.src = persona.foto;


let profesion = document.getElementById("profesion");
profesion.innerText = persona.profesion;

let direccion = document.getElementById("direccion");
direccion.innerText = persona.direccion.calle + ", " + persona.direccion.ciudad + ", " + persona.direccion.estado;

let nombre = document.getElementById("nombre");
nombre.innerText = persona.nombre + " " + persona.apellido;

let edad = document.getElementById("edad");
edad.innerText = persona.edad + " años";

let hobbies = document.getElementById("hobbies");
hobbies.innerHTML = "";

persona.hobbies.forEach(hobby => {
    let li = document.createElement("li");
    li.innerText = hobby;
    hobbies.appendChild(li);
});


//Marge



const persona2 = {
    nombre: "Marge",
    apellido: "Simpson",
    edad: 38,
    profesion: "Ama de casa",
    foto: "https://i.pinimg.com/736x/27/38/e4/2738e4e8ae775af0a9c359b1a7b4ca5a.jpg",
    direccion: {
        calle: "742 Evergreen Terrace",
        ciudad: "Springfield",
        estado: "Illinois"
    },
    hobbies: ["Cocinar", "Cuidar a la familia", "Pintar"]
};

let foto2 = document.getElementById("foto2");
foto2.src = persona2.foto;

let profesion2 = document.getElementById("profesion2");
profesion2.innerText = persona2.profesion;

let direccion2 = document.getElementById("direccion2");
direccion2.innerText = persona2.direccion.calle + ", " + persona2.direccion.ciudad + ", " + persona2.direccion.estado;

let nombre2 = document.getElementById("nombre2");
nombre2.innerText = persona2.nombre + " " + persona2.apellido;

let edad2 = document.getElementById("edad2");
edad2.innerText = persona2.edad + " años";

let hobbies2 = document.getElementById("hobbies2");
hobbies2.innerHTML = "";

persona2.hobbies.forEach(hobby => {
    let li = document.createElement("li");
    li.innerText = hobby;
    hobbies2.appendChild(li);
});
