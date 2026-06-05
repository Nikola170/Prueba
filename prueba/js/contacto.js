// Carga la configuración desde config.json e inicializa EmailJS



fetch("../json/config.json")
    .then(res => res.json())
    .then(cfg => {
        emailjs.init(cfg.emailjs.publicKey);
        window._ejsCfg = cfg.emailjs;
    })
    .catch(err => console.error("Error cargando config.json:", err));



function enviar() {
    var nombre = document.getElementById("f-nombre").value.trim();
    var email = document.getElementById("f-email").value.trim();
    var mensaje = document.getElementById("f-mensaje").value.trim();
    var btn = document.getElementById("btn");

    document.getElementById("ok").className = "msg";
    document.getElementById("err").className = "msg";

    if (!nombre || !email || !mensaje) {
        alert("Por favor rellena todos los campos.");
        return;
    }

    if (!window._ejsCfg) {
        alert("La configuración aún no ha cargado. Inténtalo de nuevo.");
        return;
    }

    btn.disabled = true;
    btn.textContent = "Enviando...";

    emailjs.send(window._ejsCfg.serviceId, window._ejsCfg.templateId, {
        nombre: nombre,
        email: email,
        correo: email,
        message: mensaje
    }).then(function () {
        document.getElementById("ok").className = "msg ok";
        document.getElementById("f-nombre").value = "";
        document.getElementById("f-email").value = "";
        document.getElementById("f-mensaje").value = "";
        btn.disabled = false;
        btn.textContent = "Enviar mensaje →";
    }).catch(function (err) {
        console.error("EmailJS error:", err);
        document.getElementById("err").className = "msg err";
        btn.disabled = false;
        btn.textContent = "Enviar mensaje →";
    });
}