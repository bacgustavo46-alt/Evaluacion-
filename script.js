let input1=document.getElementById("nombre")
let input2=document.getElementById("estado")
let input3=document.getElementById("edad")
let caja=document.getElementById("registro")
let button=document.getElementById("boton")
let arreglo=[];

button.addEventListener("click", llamar)

function llamar (){
let objeto={
    Nombre:nombre.value,
    Estado:estado.value,
    Edad:edad.value,
}
arreglo.push(objeto)
console.log(arreglo)
caja.innerHTML=caja.innerHTML+
`<div>
<p>${objeto.Nombre}</p>
<p>${objeto.Estado}</p>
<p>${objeto.Edad}</p>
<hr>






</div>`
}