# Buena práctica de seguridad: uso de React para prevenir XSS

## Aplicación evaluada
ToDoList-App, aplicación web desarrollada con React y Vite. Las tareas se ingresan desde un formulario y se muestran en el listado y en el panel de detalles.

## Riesgo identificado
Un usuario puede escribir texto que parezca HTML o JavaScript en el título o la descripción de una tarea. Si la aplicación insertara ese contenido como HTML sin depurarlo, podría producirse una vulnerabilidad de Cross-Site Scripting (XSS).

## Práctica aplicada
Se utiliza la protección integrada de React al interpolar datos mediante expresiones JSX normales. React trata el valor como texto y escapa los caracteres especiales antes de representarlos en el DOM. El proyecto evita `dangerouslySetInnerHTML` y no escribe datos de usuario mediante `innerHTML`.

## Código relevante
En `src/App.jsx`, el listado muestra los datos así:

```jsx
<span className="task-title">{task.title}</span>
<span className="task-description">
  {task.description || 'Sin descripción'}
</span>
```

En el panel de detalles se utiliza el mismo patrón:

```jsx
<h2>{selected.title}</h2>
<p>{selected.description || 'Esta tarea no tiene descripción.'}</p>
```

No se convierten los valores recibidos en cadenas HTML ni se usa `dangerouslySetInnerHTML`.

## Procedimiento de demostración
1. Ejecutar `npm install` y luego `npm run dev`.
2. En la aplicación, seleccionar **Nueva tarea**.
3. Presionar **Probar protección XSS**. El formulario se completa con una cadena HTML de prueba que contiene un evento `onerror`.
4. Presionar **Guardar tarea**.
5. Observar el listado: la etiqueta se presenta literalmente como texto. No se ejecuta una alerta ni se crea una imagen.
6. Abrir la tarea para confirmar que el panel de detalles también la presenta como texto.

## Resultado esperado
La cadena de prueba permanece visible como texto y no se ejecuta como código. La protección depende de mantener el renderizado JSX normal y no introducir posteriormente un punto de inserción de HTML inseguro.

## Alcance
Esta práctica reduce el riesgo de XSS en los campos de texto renderizados por React. No sustituye otras medidas de seguridad: validación del lado del servidor, controles de acceso, protección de datos, cabeceras de seguridad y sanitización de HTML si en el futuro se decide permitir contenido enriquecido.

## Referencias
- React. (s. f.). *Common components: dangerouslySetInnerHTML*. https://react.dev/reference/react-dom/components/common
- MDN Web Docs. (s. f.). *Cross-site scripting (XSS)*. https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS
- OWASP. (s. f.). *React Security Cheat Sheet*. https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets_draft/React_Security_Cheat_Sheet.md
