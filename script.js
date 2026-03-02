// Exercicio 1

document.addEventListener("keydown", function(e){
    if (e.key === "r"){
        document.body.style.backgroundColor = "red"
    } else if (e.key === "g"){
        document.body.style.backgroundColor = "green"
    
    }else {
        document.body.style.backgroundColor = "blue"
    }
})


// Exercicio 2 

document.addEventListener("keydown", function(e){

console.log(e.key);

if(e.key === "r"){
document.body.style.backgroundColor = "red";
}
else if(e.key === "g"){
document.body.style.backgroundColor = "green";
}
else if(e.key === "b"){
document.body.style.backgroundColor = "blue";
}

});


// Exercicio 3

document.addEventListener("keydown", function(e){

let tecla = e.key.toLowerCase();

if(tecla === "r"){
document.body.style.backgroundColor = "red";
}
else if(tecla === "g"){
document.body.style.backgroundColor = "green";
}
else if(tecla === "b"){
document.body.style.backgroundColor = "blue";
}

});



// Exercício 4
document.addEventListener("keydown", function(e){

let tecla = e.key.toLowerCase();
let texto = document.getElementById("nomeCor");

if(tecla === "r"){
document.body.style.backgroundColor = "red";
texto.innerHTML = "Vermelho";
}
else if(tecla === "g"){
document.body.style.backgroundColor = "green";
texto.innerHTML = "Verde";
}
else if(tecla === "b"){
document.body.style.backgroundColor = "blue";
texto.innerHTML = "Azul";
}

});


// Exercício 5
document.addEventListener("keydown", function(e){

let tecla = e.key.toLowerCase();
let texto = document.getElementById("nomeCor");

if(tecla === "r"){
document.body.style.backgroundColor = "red";
texto.innerHTML = "Vermelho";
}
else if(tecla === "g"){
document.body.style.backgroundColor = "green";
texto.innerHTML = "Verde";
}
else if(tecla === "b"){
document.body.style.backgroundColor = "blue";
texto.innerHTML = "Azul";
}
else if(tecla === "y"){
document.body.style.backgroundColor = "yellow";
texto.innerHTML = "Amarelo";
}
else if(tecla === "p"){
document.body.style.backgroundColor = "purple";
texto.innerHTML = "Roxo";
}

});



// Exercício 6
document.addEventListener("keydown", function(e){

let tecla = e.key.toLowerCase();
let texto = document.getElementById("nomeCor");

if(tecla === "x"){
document.body.style.backgroundColor = "";
texto.innerHTML = "Cor removida";
}

});



// Exercício 7
const cores = {
r: "red",
g: "green",
b: "blue",
y: "yellow",
p: "purple"
};

document.addEventListener("keydown", function(e){

let tecla = e.key.toLowerCase();
let texto = document.getElementById("nomeCor");

if(cores[tecla]){
document.body.style.backgroundColor = cores[tecla];
texto.innerHTML = cores[tecla];
}

});


// Exercício 8
const rgb = {
r: "rgb(255,0,0)",
g: "rgb(0,128,0)",
b: "rgb(0,0,255)",
y: "rgb(255,255,0)",
p: "rgb(128,0,128)"
};

document.addEventListener("keydown", function(e){

let tecla = e.key.toLowerCase();

if(rgb[tecla]){
console.log(rgb[tecla]);
}

});



// Exercício 9
let lista = ["red","green","blue","yellow","purple"];
let indice = -1;

document.addEventListener("keydown", function(){

indice++;

if(indice >= lista.length){
indice = 0;
}

document.body.style.backgroundColor = lista[indice];

});




// Exercício 10
document.addEventListener("keydown", function(e){

let tecla = e.key.toLowerCase();

if(tecla === "n"){
document.body.style.backgroundColor = "black";
document.body.style.color = "white";
}
else if(tecla === "d"){
document.body.style.backgroundColor = "white";
document.body.style.color = "black";
}

});
