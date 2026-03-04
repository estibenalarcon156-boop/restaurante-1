function contactar(){
    // let nombre = document.getElementById('nombre').value
    // let correo = document.getElementById('correo').value
    // let mensaje = document.getElementById('mensaje').value

    // if (!nombre || !correo || !mensaje){
    //     alert('error faltan datoss');
    // }
    // else{
    // alert(nombre + "su mensaje ha sido enviado. Gracias por contactarnos!");
    // }

    let bolsa = document.querySelectorAll('.form-control');
    let nombre = bolsa[0].value;
    for (let i = 0; i < bolsa.length; i++) {
        const elemento = bolsa[i].value;
        
        if (!nombre || !correo || !mensaje){
            Swal.fire({
               icon: "error",
              title: "¡faltan datos.!",
               text: "complete los espacios faltantes",
             });
            // alert('error faltan datoss');
            // return; //encuenra un campo vacio y no busca mas
        }
        else{
          alert(elemento + " su mensaje ha sido enviado. Gracias por contactarnos!");
          return;
          
        }

    }
    
    // let correo = bolsa[1].value;
    // let mensaje = bolsa[2].value;
    // alert(nombre);
    // alert(correo);
    // alert(mensaje);

}