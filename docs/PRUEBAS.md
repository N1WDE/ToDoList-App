# Procedimiento de instalación y pruebas

## Requisitos
- Node.js 18 o superior y npm.
- Navegador actualizado (Chrome, Edge o Firefox).
- Conexión a Internet para instalar dependencias.

## Instalación
```bash
git clone https://github.com/N1WDE/ToDoList-App.git
cd ToDoList-App
npm install
npm run dev
```
Abrir la URL local indicada por Vite, normalmente http://localhost:5173.

## Casos de prueba
| No. | Acción | Resultado esperado |
|---|---|---|
| 1 | Abrir la aplicación por primera vez | Se muestra el resumen y el estado vacío |
| 2 | Crear tarea con nombre, descripción y tipo Trabajo | La tarea aparece en la lista |
| 3 | Crear tareas de tipo Casa y Negocios | Se muestran las categorías correctas |
| 4 | Intentar guardar sin nombre | Se muestra validación y no se crea |
| 5 | Abrir una tarea | Se muestran sus detalles |
| 6 | Marcar una tarea como completada | Cambia su estado y los contadores |
| 7 | Filtrar por Pendientes o Completadas | Solo aparecen tareas del filtro |
| 8 | Buscar por título o descripción | Se muestran coincidencias |
| 9 | Recargar el navegador | Las tareas permanecen guardadas |
| 10 | Eliminar una tarea | Desaparece de la lista |
| 11 | Usar el botón “Probar protección XSS” al crear una tarea y guardar | El texto con etiquetas HTML se muestra literalmente; no aparece una alerta ni se inserta una imagen |

## Compilar
```bash
npm run build
npm run preview
```
El comando build genera la carpeta dist con la versión de producción.

## Persistencia y limitaciones
La aplicación utiliza localStorage del navegador. No requiere servidor ni base de datos, pero los datos no se sincronizan entre dispositivos. Borrar los datos del sitio elimina las tareas guardadas.
