const botonAgregar = document.querySelectorAll('.btn-agregar');

for (boton of botonAgregar){
    boton.onclick = function () {
        console.log('Modelo Agregado!');
        
        alert('Modelo Agregado!');
    }
}

// boton info
const botones = document.querySelectorAll('.btn-info');
botones.forEach((boton)=>{
    boton.addEventListener('click',()=>{
    // boton representa el botón que presionaste.
    // .closest() busca el elemento padre más cercano que tenga la clase card_textos.
        console.log(boton.closest('.card_textos'));
    })
})