

    const clientes = [
      { id: 1, nombre: "Gerardo Villarreal", rol: "Contacto de zona norte", zona: "Norte", coords: [25.783, -100.25] },
      { id: 2, nombre: "Sonia Báez", rol: "Responsable de compras", zona: "Oriente", coords: [25.67, -100.03] },
      { id: 3, nombre: "Alejandra Gutiérrez", rol: "Ventas corporativas", zona: "Centro", coords: [25.686, -100.316] },
      { id: 4, nombre: "Luis Martínez", rol: "Gerente de zona", zona: "Sur", coords: [25.55, -100.30] },
      { id: 5, nombre: "Isabel Flores", rol: "Compras empresariales", zona: "Poniente", coords: [25.72, -100.45] },
      { id: 6, nombre: "Carlos Alanís", rol: "Atención a proyectos", zona: "Norte", coords: [25.80, -100.20] }
   ];

    let ruta = [];
    let polyline;
    let markers = []; 

    const map = L.map('map').setView([25.70, -100.15], 10);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);

    function cargarClientes() {
      const cont = document.getElementById("clientes");
      cont.innerHTML = "";

      clientes.forEach(c => {
        const div = document.createElement("div");
        div.className = "cliente";
        div.innerHTML = `
          <strong>${c.nombre}</strong><br>
          ${c.rol}<br>
          <span class="tag">Zona ${c.zona}</span>
        `;
        div.onclick = () => seleccionarCliente(c);
        cont.appendChild(div);
      });
    }

    function seleccionarCliente(c) {
      ruta.push(c);
      actualizarMapa();
      actualizarListaRuta();
    }

    function actualizarMapa() {
      
      if (polyline) {
        map.removeLayer(polyline);
        polyline = null;
      }

    
      markers.forEach(m => map.removeLayer(m));
      markers = [];

      const puntos = ruta.map(c => c.coords);

      if (puntos.length > 0) {
        polyline = L.polyline(puntos, { color: 'blue', weight: 4 }).addTo(map);

    
        puntos.forEach((p, i) => {
          const mk = L.marker(p).addTo(map).bindPopup(ruta[i].nombre);
          markers.push(mk);
        });

        
        const bounds = L.latLngBounds(puntos);
        if (puntos.length === 1) {
          map.setView(puntos[0], 13);
        } else {
          map.fitBounds(bounds, { padding: [50, 50] });
        }
      }

      calcularDistancia();
    }

    function actualizarListaRuta() {
      const lista = document.getElementById("listaRuta");
      lista.innerHTML = "";

      
      ruta.forEach((c) => {
        const li = document.createElement("li");
        li.textContent = `${c.nombre} - Zona ${c.zona}`;
        lista.appendChild(li);
      });
    }

    function calcularDistancia() {
      let total = 0;
      for (let i = 0; i < ruta.length - 1; i++) {
        const a = L.latLng(ruta[i].coords);
        const b = L.latLng(ruta[i + 1].coords);
        total += a.distanceTo(b) / 1000;
      }
      document.getElementById("distancia").innerText = total.toFixed(2) + " km";
    }

    function limpiarRuta() {
      ruta = [];

      if (polyline) {
        map.removeLayer(polyline);
        polyline = null;
      }

      markers.forEach(m => map.removeLayer(m));
      markers = [];

      document.getElementById("distancia").innerText = "0 km";
      document.getElementById("listaRuta").innerHTML = "";
    }

    cargarClientes();

