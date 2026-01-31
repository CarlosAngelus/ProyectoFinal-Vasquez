# K·BEAUTY - E-commerce de Maquillaje Coreano

Tienda online especializada en productos de belleza coreana (K-Beauty), desarrollada con React y Firebase.

## 📋 Descripción

Aplicación web de e-commerce tipo Single Page Application (SPA) que permite a los usuarios explorar, filtrar y comprar productos de maquillaje y skincare coreano. La aplicación cuenta con un carrito de compras funcional, categorización de productos, y sistema de checkout integrado con Firebase.

## ✨ Características

- **Catálogo de productos** con imágenes y descripciones detalladas
- **Navegación por categorías**: Skincare, Makeup, Suncare
- **Vista detallada** de cada producto
- **Carrito de compras** con gestión de cantidades
- **Sistema de checkout** con formulario de datos del comprador
- **Persistencia de datos** en Firebase Firestore
- **Diseño minimalista** y clean siguiendo tendencias de diseño coreano
- **Responsive** adaptado a móviles y tablets

## 🛠️ Tecnologías utilizadas

- **React 18** - Librería principal
- **React Router DOM** - Navegación entre vistas
- **Firebase/Firestore** - Base de datos en la nube
- **Bootstrap 5** - Framework CSS
- **CSS personalizado** - Estilos minimalistas
- **Context API** - Gestión de estado global

## 📁 Estructura del proyecto

```
ecommerce-kbeauty/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── CartWidget.js
│   │   ├── Item.js
│   │   ├── ItemCount.js
│   │   ├── ItemDetail.js
│   │   ├── ItemList.js
│   │   ├── CartItem.js
│   │   ├── Loader.js
│   │   └── NavBar.js
│   ├── context/
│   │   └── CartContext.js
│   ├── pages/
│   │   ├── Cart.js
│   │   ├── CheckoutForm.js
│   │   ├── ItemDetailContainer.js
│   │   └── ItemListContainer.js
│   ├── utils/
│   │   └── populateFirestore.js
│   ├── App.css
│   ├── App.js
│   ├── firebase.js
│   ├── index.css
│   └── index.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tuusuario/ProyectoFinal+TuApellido.git
cd ecommerce-kbeauty
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar Firebase**
   - Crear un proyecto en [Firebase Console](https://console.firebase.google.com/)
   - Habilitar Firestore Database
   - Copiar las credenciales del proyecto

4. **Configurar variables de entorno**
   - Duplicar el archivo `.env.example` y renombrarlo a `.env`
   - Completar con tus credenciales de Firebase:
```env
REACT_APP_FIREBASE_API_KEY=tu_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=tu_proyecto_id
REACT_APP_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
REACT_APP_FIREBASE_APP_ID=tu_app_id
```

5. **Poblar la base de datos**
   - Editar `src/utils/populateFirestore.js` con tus credenciales
   - Ejecutar el script:
```bash
node src/utils/populateFirestore.js
```

6. **Iniciar la aplicación**
```bash
npm start
```

La aplicación se abrirá en `http://localhost:3000`

## 📦 Scripts disponibles

- `npm start` - Inicia el servidor de desarrollo
- `npm build` - Genera la versión de producción
- `npm test` - Ejecuta los tests
- `npm eject` - Expone la configuración de webpack

## 🎨 Diseño

El diseño sigue una estética minimalista inspirada en el K-Beauty:
- **Colores**: Paleta neutral con blanco, negro y grises
- **Tipografía**: Sans-serif moderna y limpia
- **Espaciado**: Generoso uso de espacios en blanco
- **Imágenes**: Fotografías de productos en alta calidad
- **Interacciones**: Animaciones sutiles y transiciones suaves

## 🔥 Funcionalidades Firebase

### Colecciones en Firestore

**products** - Almacena información de productos
```javascript
{
  name: "Nombre del producto",
  category: "skincare | makeup | suncare",
  price: 24990,
  stock: 15,
  description: "Descripción del producto",
  image: "URL de la imagen"
}
```

**orders** - Registra las órdenes de compra
```javascript
{
  buyer: {
    name: "Nombre completo",
    email: "correo@ejemplo.com",
    phone: "123456789",
    address: "Dirección de envío"
  },
  items: [
    {
      id: "producto_id",
      name: "Nombre del producto",
      price: 24990,
      quantity: 2
    }
  ],
  total: 49980,
  date: timestamp
}
```

## 🔄 Flujo de compra

1. Usuario explora el catálogo o navega por categorías
2. Selecciona un producto para ver detalles
3. Elige la cantidad deseada (respetando stock disponible)
4. Agrega el producto al carrito
5. Puede continuar comprando o ir al carrito
6. En el carrito puede modificar cantidades o eliminar productos
7. Procede al checkout y completa el formulario
8. Recibe confirmación con ID de orden

## 📱 Responsive Design

La aplicación está optimizada para:
- **Desktop**: Experiencia completa con grid de productos
- **Tablet**: Adaptación de columnas y menú
- **Mobile**: Navegación hamburguesa y diseño vertical

## 🌐 Deploy

Para deployar la aplicación, puedes usar servicios como:

**Vercel**
```bash
npm install -g vercel
vercel
```

**Netlify**
```bash
npm run build
# Subir la carpeta build/ a Netlify
```

**Firebase Hosting**
```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy
```

## 📝 Buenas prácticas implementadas

- Componentes funcionales con hooks
- Separación de componentes contenedores y presentacionales
- Context API para estado global
- Renderizado condicional (loaders, mensajes de error)
- Validaciones de stock
- Manejo de errores con try-catch
- Código limpio y comentado
- Nombres descriptivos siguiendo convenciones
- Variables de entorno para credenciales sensibles

## 🤝 Convenciones

- **Componentes**: PascalCase (ej: ItemDetail)
- **Funciones**: camelCase (ej: addToCart)
- **Archivos**: Mismo nombre que el componente
- **Variables**: camelCase descriptivo
- **CSS**: kebab-case para clases

## 🐛 Solución de problemas

**Error: Firebase no está configurado**
- Verificar que el archivo `.env` existe y tiene las credenciales correctas
- Reiniciar el servidor de desarrollo después de crear el `.env`

**Los productos no se muestran**
- Verificar que ejecutaste el script `populateFirestore.js`
- Revisar la consola de Firebase para confirmar que los documentos existen

**Error de CORS**
- Verificar las reglas de seguridad en Firebase Console
- Asegurarse de que Firestore esté en modo de prueba

## 📄 Licencia

Este proyecto fue desarrollado como entrega final del curso de React en Coderhouse.

## 👤 Autor

**Tu Nombre**
- GitHub: [@tuusuario](https://github.com/tuusuario)

---

Desarrollado con ❤️ usando React y Firebase
