# ToDoList-App

Aplicación web para administrar tareas, desarrollada con React y Vite como proyecto de Introducción al Desarrollo de Aplicaciones Móviles.

## Funcionalidades
- Resumen de tareas totales, pendientes y completadas.
- Registro de tareas con nombre, descripción y tipo: Trabajo, Casa o Negocios.
- Listado, búsqueda y filtros por estado.
- Marcar tareas como completadas o pendientes.
- Vista de detalles de cada tarea.
- Eliminación de tareas.
- Persistencia con localStorage del navegador.

## Requisitos
- Node.js 18 o superior.
- npm y navegador actualizado.

## Instalación y ejecución
```bash
git clone https://github.com/N1WDE/ToDoList-App.git
cd ToDoList-App
npm install
npm run dev
```
Abre la dirección local indicada por Vite (normalmente http://localhost:5173).

## Compilar
```bash
npm run build
npm run preview
```

## Pruebas manuales
Consulta [docs/PRUEBAS.md](docs/PRUEBAS.md) para seguir los casos de prueba. El prototipo se encuentra en [docs/WIREFRAME.md](docs/WIREFRAME.md).

## Persistencia y alcance
Las tareas se almacenan localmente en el navegador. No se necesita backend, pero los datos no se sincronizan entre dispositivos y se pierden al borrar los datos del sitio.

## Entrega académica
- Repositorio: https://github.com/N1WDE/ToDoList-App
- Wireframes y experiencia de usuario: docs/WIREFRAME.md
- Buena práctica de seguridad XSS: docs/SEGURIDAD.md
- Instalación y pruebas: docs/PRUEBAS.md
