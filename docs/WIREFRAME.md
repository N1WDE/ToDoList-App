# Prototipo / Wireframe — ToDoList-App

## 1. Pantalla principal (Resumen)
```text
┌──────────────────────────────────────────────────────────────┐
│ todo list                 Mi espacio > Resumen     Fecha     │
├───────────────┬──────────────────────────────────────────────┤
│ ESPACIO       │ Buenos días                                   │
│ Resumen       │ Aquí tienes un vistazo de tus pendientes.    │
│ Mis tareas    │                              [+ Nueva tarea]  │
│ Completadas   │                                              │
│               │ ┌────────────┐ ┌────────────┐ ┌────────────┐ │
│ CATEGORÍAS    │ │ Total      │ │ Pendientes │ │ Completadas│ │
│ Trabajo       │ │     8      │ │     5      │ │     3      │ │
│ Casa          │ └────────────┘ └────────────┘ └────────────┘ │
│ Negocios      │                                              │
│               │ Tus tareas                 [Buscar...]       │
│               │ [Todas] [Pendientes] [Completadas]           │
│               │ ○ Preparar informe       Trabajo    07 dic  │
│               │ ○ Comprar alimentos      Casa       07 dic  │
│               │ ✓ Enviar propuesta       Negocios   06 dic  │
└───────────────┴──────────────────────────────────────────────┘
```
**Funcionalidad y experiencia:** el usuario ve el resumen, filtra tareas, busca texto, crea registros y abre tareas para consultar sus detalles. En móvil, la navegación se adapta a una barra superior.

## 2. Formulario de nueva tarea
```text
┌────────────────────────────────────────┐
│ NUEVO PENDIENTE                  [ X ]  │
│ Crear tarea                             │
│ Nombre de la tarea                     │
│ [ Ej. Preparar presentación          ] │
│ Descripción                            │
│ [ Agrega algunos detalles...         ] │
│ [                                    ] │
│ Tipo de tarea                          │
│ [ Trabajo                         v ]  │
│                                        │
│                 [Cancelar] [Guardar]   │
└────────────────────────────────────────┘
```
**Funcionalidad y experiencia:** permite ingresar nombre, descripción y tipo (Trabajo, Casa o Negocios). El nombre es obligatorio. Al guardar, aparece en la lista y se actualizan los indicadores.

## 3. Detalle de tarea
```text
┌──────────────────────────────────────┐
│ DETALLES DE TAREA                [X] │
│ [ Trabajo ]                          │
│ Preparar presentación                │
│ Revisar los datos del proyecto...    │
│ Estado                 Pendiente     │
│ Fecha de creación      7 dic 2026    │
│ [ Marcar como completada ]           │
│ [ Eliminar tarea ]                   │
└──────────────────────────────────────┘
```
**Funcionalidad y experiencia:** se muestran nombre, descripción, categoría, estado y fecha. El usuario puede cambiar el estado o eliminar la tarea.

## Flujo de usuario
Inicio → Nueva tarea → Completar datos → Guardar → Consultar detalles → Marcar completada o eliminar.
