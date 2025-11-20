import readline from 'readline';
import {
  agregarTarea,
  eliminarTarea,
  marcarCompletada,
  filtrarTareas,
  mostrarTareas
} from './funciones.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function mostrarMenu() {
  console.log(`
=== MINI LISTA DE TAREAS ===
1. Mostrar todas las tareas
2. Agregar nueva tarea
3. Marcar tarea como completada
4. Eliminar tarea
5. Ver tareas completadas
6. Ver tareas pendientes
0. Salir
`);
}

function ejecutarMenu() {
  mostrarMenu();
  rl.question("Elige una opción: ", (opcion) => {
    switch (opcion) {
      case '1':
        mostrarTareas();
        break;
      case '2':
        rl.question("Descripción de la nueva tarea: ", (desc) => {
          agregarTarea(desc);
          console.log("Tarea agregada.");
          ejecutarMenu();
        });
        return;
      case '3':
        rl.question("ID de la tarea a completar: ", (id) => {
          marcarCompletada(parseInt(id));
          console.log("Tarea marcada como completada.");
          ejecutarMenu();
        });
        return;
      case '4':
        rl.question("ID de la tarea a eliminar: ", (id) => {
          eliminarTarea(parseInt(id));
          console.log("Tarea eliminada.");
          ejecutarMenu();
        });
        return;
      case '5':
        console.log("Tareas completadas:");
        console.log(filtrarTareas(true));
        break;
      case '6':
        console.log("Tareas pendientes:");
        console.log(filtrarTareas(false));
        break;
      case '0':
        rl.close();
        return;
      default:
        console.log("Opción no válida.");
    }
    ejecutarMenu();
  });
}

ejecutarMenu();
