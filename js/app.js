
function contactar() {
    let nombre = document.querySelector('input[type="text"]').value;
    let campos = document.querySelectorAll('.form-control');

     for (let i = 0; i < campos.length; i++) {
        if (campos[i].value === "") {
             Swal.fire({
               icon: "error",
              title: "¡Oops...!",
               text: "complete los espacios faltantes",
             });
             return;
         }
     
        else{
          Swal.fire({
          title: "¡Reservación enviada!",
          text: "Su reservación ha sido pedida correctamente.",
          icon: "success",
          confirmButtonText: "Aceptar"
           });
        }
    }
 }
