let tareas = [];

// 🟢 Agregar tarea
document.getElementById("btnAgregar").addEventListener("click", () => {
  const titulo = document.getElementById("titulo").value.trim();
  const estado = document.getElementById("estado").value;
  const prioridad = document.getElementById("prioridad").value;
  const fecha = document.getElementById("fecha").value;

  if (!titulo || !fecha) {
    alert("⚠️ Completa todos los campos antes de agregar.");
    return;
  }

  const nuevaTarea = { titulo, estado, prioridad, fecha };
  tareas.push(nuevaTarea);

  alert("✅ Tarea agregada correctamente.");

  // Limpiar campos
  document.getElementById("titulo").value = "";
  document.getElementById("fecha").value = "";
  document.getElementById("estado").value = "Pendiente";
  document.getElementById("prioridad").value = "Alta";
});

// 🟡 Listar tareas
document.getElementById("btnListar").addEventListener("click", () => {
  const lista = document.getElementById("listaTareas");
  lista.textContent = "";

  if (tareas.length === 0) {
    lista.textContent = "📭 No hay tareas registradas";
  } else {
    tareas.forEach((t, i) => {
      lista.textContent += `${i + 1}. ${t.titulo} [${t.estado}] (${t.prioridad}) - Vence: ${t.fecha}\n`;
    });
  }

  verificarRecordatorios();
});

// 🔔 Verificar recordatorios visuales
function verificarRecordatorios() {
  const hoy = new Date();
  const hoyUTC = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const listaRecordatorios = document.getElementById("listaRecordatorios");

  listaRecordatorios.innerHTML = "";
  let tieneRecordatorios = false;

  tareas.forEach(t => {
    const [anio, mes, dia] = t.fecha.split("-").map(Number);
    const fechaTarea = new Date(anio, mes - 1, dia);
    const diffTiempo = fechaTarea - hoyUTC;
    const diasRestantes = Math.floor(diffTiempo / (1000 * 60 * 60 * 24));

    let li = document.createElement("li");

    if (diasRestantes < 0) {
      li.textContent = `❌ La tarea "${t.titulo}" ya venció (${t.fecha}).`;
      li.classList.add("vencido");
      tieneRecordatorios = true;
    } else if (diasRestantes <= 2) {
      li.textContent = `⚠️ La tarea "${t.titulo}" vence pronto (${t.fecha}).`;
      li.classList.add("proximo");
      tieneRecordatorios = true;
    }

    if (li.textContent !== "") listaRecordatorios.appendChild(li);
  });

  if (!tieneRecordatorios) {
    listaRecordatorios.innerHTML = "<li>No hay recordatorios por el momento.</li>";
  }
}



