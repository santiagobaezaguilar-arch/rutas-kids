# Rutas Seguras Kids

## Descripción del proyecto
Rutas Seguras Kids es un sitio web desarrollado en HTML, CSS y JavaScript para la gestión visual y operativa de rutas escolares. El proyecto está pensado para que una institución o un administrador pueda registrar estudiantes, crear rutas y visualizar información relacionada con cada ruta de forma clara y moderna.

El diseño principal busca transmitir seguridad, organización y tecnología, con una interfaz amigable para usuarios que gestionan transporte escolar.

## Objetivo
- Organizar y administrar rutas escolares.
- Registrar estudiantes y asociarlos a una ruta.
- Mostrar información de cada ruta en tarjetas visuales.
- Consultar el clima de la ciudad de una ruta mediante una API externa.
- Guardar los datos en localStorage para conservar la información entre recargas.

## Funcionalidades principales
### Página principal
- Presentación de la empresa: descripción, misión, visión y galería.
- Sección informativa sobre Rutas Seguras Kids.

### Página de rutas
- Formulario para registrar estudiantes.
- Formulario para crear rutas escolares.
- Lista de estudiantes registrados.
- Lista de rutas registradas.
- Visualización del clima de la primera ruta registrada o de la ciudad seleccionada.
- Edición y eliminación de rutas y estudiantes.
- Agregado de estudiantes a una ruta existente.

## Tecnologías utilizadas
- HTML5
- CSS3
- JavaScript vanilla
- LocalStorage para persistencia de datos
- OpenWeather API para el clima
- Web Components para las tarjetas de rutas

## Estructura de archivos
- `index.html`: página principal con información corporativa.
- `rutas.html`: página principal del sistema de gestión de rutas escolares.
- `app.js`: lógica del sistema de rutas, formularios, renderizado, clima y persistencia.
- `style.css`: estilos generales de la página principal y la página de rutas.
- `estilo.css`: estilos alternativos utilizados por `htmltest.html`.
- `htmltest.html`: versión de prueba o alternativa del layout.
- `mercado.js`: archivo vacío o sin uso en el proyecto actual.
- `readme.md`: documentación del proyecto.

## Flujo de uso
1. Abrir `index.html` para conocer la empresa y la propuesta del proyecto.
2. Abrir `rutas.html` para acceder al sistema de gestión.
3. Registrar estudiantes desde el formulario correspondiente.
4. Crear una ruta con nombre, conductor, ciudad, hora e imagen opcional.
5. Ver las rutas y estudiantes en pantalla.
6. Editar o eliminar elementos según sea necesario.

## Persistencia de datos
El proyecto guarda la información en `localStorage`, lo que permite:
- Recuperar rutas y estudiantes después de recargar la página.
- Mantener los datos en el navegador del usuario sin necesidad de un backend.

## Integración con clima
El archivo `app.js` consume la API de OpenWeather para obtener la temperatura y descripción climática de la ciudad indicada en una ruta. Esta información se muestra en la sección de clima de la página.

## Funcionalidades adicionales
- Uso de componentes personalizados (`route-card`) para mostrar cada ruta.
- Botones de edición y eliminación para administrar registros rápidamente.
- Selección de estudiantes al crear una ruta.

## Cómo ejecutar el proyecto
No se requiere instalación ni dependencias externas.

1. Clona o descarga el proyecto.
2. Abre `index.html` o `rutas.html` en tu navegador.
3. Si quieres probar directamente el sistema de rutas, usa `rutas.html`.

## Notas importantes
- El proyecto está pensado para ejecutarse en el navegador.
- `mercado.js` no contiene lógica activa actualmente.
- `htmltest.html` es una variante visual del mismo sistema.

## Capturas
<img width="1898" height="909" alt="image" src="https://github.com/user-attachments/assets/6cd5b43f-e662-45fa-8301-0e31144b5f56" />
<img width="1897" height="918" alt="image" src="https://github.com/user-attachments/assets/158888da-9f4f-4a92-814a-d2dcbbb79de4" />
<img width="1645" height="463" alt="image" src="https://github.com/user-attachments/assets/6e6418fd-07e4-4e07-93c9-597266e0dbf1" />
<img width="1618" height="744" alt="image" src="https://github.com/user-attachments/assets/0aa5464c-1b2d-40ca-8794-bbfb31da94db" />
<img width="1897" height="708" alt="image" src="https://github.com/user-attachments/assets/92e2f402-dd6a-46f0-8d83-a352d1886af4" />
<img width="1636" height="770" alt="image" src="https://github.com/user-attachments/assets/b1a1d3a0-61c1-453a-b6cb-e051985053fb" />

## Créditos
Proyecto desarrollado para una práctica de JavaScript y manejo de DOM.
