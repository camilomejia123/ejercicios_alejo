type NotificacionEmail = {
  tipo: "email";
  destinatario: string;
  asunto: string;
  mensaje: string;
};

type NotificacionSMS = {
  tipo: "sms";
  numero: string;
  mensaje: string;
};

type NotificacionPush = {
  tipo: "push";
  titulo: string;
  contenido: string;
};


type Notificacion = NotificacionEmail | NotificacionSMS | NotificacionPush;


function enviarNotificacion(notificacion: Notificacion) {
 
  if (notificacion.tipo === "email") {
    console.log("Enviando email a:", notificacion.destinatario);
    console.log("Asunto:", notificacion.asunto);
    console.log("Mensaje:", notificacion.mensaje);
  } 
  else if (notificacion.tipo === "sms") {
    console.log("Enviando SMS al número:", notificacion.numero);
    console.log("Mensaje:", notificacion.mensaje);
  } 
  else if (notificacion.tipo === "push") {
    console.log("Enviando notificación push");
    console.log("Título:", notificacion.titulo);
    console.log("Contenido:", notificacion.contenido);
  }
}


let email: NotificacionEmail = {
  tipo: "email",
  destinatario: "camilo@sena.edu.co",
  asunto: "Clase de programación",
  mensaje: "Recuerda entregar el ejercicio 3."
};

let sms: NotificacionSMS = {
  tipo: "sms",
  numero: "3042593476",
  mensaje: "Tu pedido está en camino."
};

let push: NotificacionPush = {
  tipo: "push",
  titulo: "Nuevo mensaje",
  contenido: "Tienes una nueva notificación en la app."
};


enviarNotificacion(email);
enviarNotificacion(sms);
enviarNotificacion(push);
