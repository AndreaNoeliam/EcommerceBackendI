# Sürya - E-Commerce Backend 💎

¡Bienvenido al repositorio oficial del Backend de **Sürya**, una plataforma de e-commerce desarrollada para la gestión y comercialización de joyería mística y accesorios finos. Este proyecto implementa una arquitectura de servidor robusta y escalable enfocada en el rendimiento, el tipado estricto de datos y la persistencia en la nube.

---

## 🛠️ Tecnologías Utilizadas

* **Runtime:** Node.js (Versión estable)
* **Framework:** Express.js
* **Base de Datos:** MongoDB Atlas (Mooongose ODM)
* **Motor de Plantillas:** Express-Handlebars
* **Protocolos de Comunicación:** HTTP (API REST) & WebSockets (Tiempo real)
* **Herramientas de Testing:** Postman

---

## 📁 Estructura del Proyecto

El diseño del software sigue el patrón arquitectónico de separación de responsabilidades:

* `src/dao/`: Capa de persistencia (Data Access Object) que aísla la lógica de MongoDB de los controladores.
* `src/models/`: Esquemas de datos rígidos para productos (`product.model.js`) y carritos (`cart.model.js`).
* `src/routes/`: Enrutadores divididos para la API comercial (`/api/products`, `/api/carts`) y el renderizado web (`views.router.js`).
* `src/public/`: Scripts del cliente (`js/products.js`) y estilos visuales CSS.
* `src/views/`: Vistas dinámicas basadas en componentes de Handlebars (`layouts/main`, `cart`, `productDetail`).

---

## 🚀 Instalación y Ejecución Local

Para clonar y levantar el servidor de desarrollo en tu entorno local, sigue estos pasos:

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/AndreaNoeliam/EcommerceBackendI.git](https://github.com/AndreaNoeliam/EcommerceBackendI.git)