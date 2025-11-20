import tareas from './data.js';

export function agregarTarea(descripcion) {
  const nuevoId = tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1;
  tareas.push({ id: nuevoId, descripcion, completada: false });
}

export function eliminarTarea(id) {
  const index = tareas.findIndex(t => t.id === id);
  if (index !== -1) tareas.splice(index, 1);
}

export function marcarCompletada(id) {
  const tarea = tareas.find(t => t.id === id);
  if (tarea) tarea.completada = true;
}

export function filtrarTareas(completadas = true) {
  return tareas.filter(t => t.completada === completadas);
}

export function mostrarTareas() {
  console.log("\nLista de tareas:");
  tareas.forEach(t => {
    console.log(`${t.id}. ${t.descripcion} [${t.completada ? "✔️" : "❌"}]`);
  });
}
