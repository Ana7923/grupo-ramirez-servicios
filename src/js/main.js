const WHATSAPP_NUMBER = "527772359356";

const form = document.getElementById("serviceForm");
const btnUbicacion = document.getElementById("btnUbicacion");
const ubicacionInput = document.getElementById("ubicacion");

const elements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

elements.forEach((element) => observer.observe(element));

btnUbicacion.addEventListener("click", () => {
  if (!navigator.geolocation) {
    alert("Tu navegador no permite obtener ubicación.");
    return;
  }

  btnUbicacion.textContent = "Obteniendo ubicación...";

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      ubicacionInput.value = mapsUrl;

      btnUbicacion.textContent = "Ubicación obtenida";
    },
    () => {
      alert(
        "No se pudo obtener la ubicación. Puedes escribir una referencia clara.",
      );
      btnUbicacion.textContent = "Usar mi ubicación actual";
    },
  );
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const telefonoAlterno = document
    .getElementById("telefonoAlterno")
    .value.trim();
  const servicio = document.getElementById("servicio").value;
  const urgencia = document.getElementById("urgencia").value;
  const ubicacion = document.getElementById("ubicacion").value.trim();
  const referencia = document.getElementById("referencia").value.trim();
  const comentarios = document.getElementById("comentarios").value.trim();

  const formMessage = document.getElementById("formMessage");

  formMessage.classList.add("hidden");
  formMessage.textContent = "";

  if (!nombre || !telefono || !servicio || !urgencia || !referencia) {
    formMessage.textContent =
      "Por favor completa los campos obligatorios antes de enviar.";
    formMessage.classList.remove("hidden");
    return;
  }

  if (telefono.length < 10) {
    formMessage.textContent = "Ingresa un número telefónico válido.";
    formMessage.classList.remove("hidden");
    return;
  }

  if (!ubicacion) {
    const continuar = confirm(
      "No agregaste ubicación por mapa. ¿Deseas continuar solo con la referencia?",
    );

    if (!continuar) {
      return;
    }
  }

  const mensaje = `
*SOLICITUD DE SERVICIO - GRUPO RAMÍREZ*

*Datos del cliente*
Nombre: ${nombre}
Teléfono principal: ${telefono}
Teléfono alterno: ${telefonoAlterno || "No proporcionado"}

*Servicio solicitado*
Servicio: ${servicio}
Urgencia: ${urgencia}

*Ubicación*
Link Maps: ${ubicacion || "No proporcionada"}
Referencia: ${referencia}

*Comentarios adicionales*
${comentarios || "Sin comentarios"}

⚠ *IMPORTANTE*:
Adjuntar fotografía del acceso, fachada o punto de referencia para facilitar la llegada del equipo.
`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;

  window.open(url, "_blank");
});
