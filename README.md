Explorador de Publicaciones desde API REST

Aplicación web interactiva que consume datos en tiempo real desde la API pública de JSONPlaceholder (/posts), permitiendo buscar publicaciones por texto, filtrar por autor de forma combinada y recargar la información de manera segura.

Funcionalidades

Consumo asíncrono de API: Peticiones HTTP gestionadas con fetch y async/await, incluyendo validación de respuesta (respuesta.ok).

Filtros combinados en tiempo real: Búsqueda instantánea por título o contenido combinada con un selector por autor (userId), manteniendo los filtros activos incluso al recargar los datos.

Control de solicitudes concurrentes: Implementación de AbortController para cancelar peticiones anteriores si el usuario recarga repetidamente, evitando respuestas cruzadas o errores innecesarios en consola.

Gestión de estados de interfaz: Indicadores claros para la carga de datos, el conteo dinámico de resultados y posibles errores de red o estados vacíos.

Diseño responsivo: Interfaz adaptable a escritorio y dispositivos móviles.

Tecnologías y conocimientos aplicados

HTML5 semántico.

Tailwind CSS (vía CDN) para maquetación responsiva.

JavaScript (ES6+): Manipulación del DOM, eventos, métodos de arreglos (.filter(), .map()), manejo de errores con try/catch y asincronía.

Git y GitHub: Control de versiones y despliegue continuo con GitHub Pages.

Demo en vivo
Puedes probar la aplicación directamente aquí: [VER DEMO](https://wilmerf27.github.io/explorador-posts-js/)
