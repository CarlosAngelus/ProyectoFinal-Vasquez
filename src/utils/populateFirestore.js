// Script para poblar la base de datos de Firebase
// Ejecutar: node src/utils/populateFirestore.js

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc } = require('firebase/firestore');

// Configuración de Firebase (reemplazar con tus credenciales)
const firebaseConfig = {
  apiKey: "AIzaSyB2B34NCBMsoBg-buWS8qJjKOOA_dwIgWQ",
  authDomain: "kbeauty-ecommerce.firebaseapp.com",
  projectId: "kbeauty-ecommerce",
  storageBucket: "kbeauty-ecommerce.firebasestorage.app",
  messagingSenderId: "272505327953",
  appId: "1:272505327953:web:b0ab64d90b260cca0ac370"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Productos de maquillaje coreano
const products = [
  // SKINCARE
  {
    name: "COSRX Advanced Snail Mucin Power Essence",
    category: "skincare",
    price: 24990,
    stock: 15,
    description: "Esencia concentrada con 96% de mucina de caracol que hidrata profundamente y mejora la textura de la piel.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80"
  },
  {
    name: "Klairs Supple Preparation Toner",
    category: "skincare",
    price: 18990,
    stock: 20,
    description: "Tónico suave que equilibra el pH de la piel y prepara para los siguientes pasos del skincare.",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&q=80"
  },
  {
    name: "Innisfree Green Tea Seed Serum",
    category: "skincare",
    price: 22990,
    stock: 12,
    description: "Sérum hidratante con extracto de semilla de té verde de Jeju que nutre y revitaliza.",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=500&q=80"
  },
  {
    name: "Laneige Water Sleeping Mask",
    category: "skincare",
    price: 28990,
    stock: 10,
    description: "Mascarilla nocturna que hidrata intensamente mientras duermes, dejando la piel luminosa.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80"
  },
  {
    name: "Etude House SoonJung pH 5.5 Relief Toner",
    category: "skincare",
    price: 16990,
    stock: 18,
    description: "Tónico calmante para pieles sensibles que mantiene el equilibrio natural de la piel.",
    image: "https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=500&q=80"
  },
  {
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    category: "skincare",
    price: 14990,
    stock: 25,
    description: "Sérum con niacinamida que reduce imperfecciones y equilibra la producción de sebo.",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500&q=80"
  },

  // MAKEUP
  {
    name: "3CE Velvet Lip Tint",
    category: "makeup",
    price: 19990,
    stock: 14,
    description: "Tinte labial de acabado aterciopelado con color intenso y larga duración.",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&q=80"
  },
  {
    name: "Peripera Ink Velvet",
    category: "makeup",
    price: 12990,
    stock: 22,
    description: "Labial líquido mate de textura ligera que se fija sin resecar los labios.",
    image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500&q=80"
  },
  {
    name: "Etude House Drawing Eye Brow",
    category: "makeup",
    price: 8990,
    stock: 30,
    description: "Lápiz de cejas retráctil con punta triangular para un trazado natural y definido.",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&q=80"
  },
  {
    name: "Clio Kill Cover Cushion",
    category: "makeup",
    price: 29990,
    stock: 8,
    description: "Base en cushion de alta cobertura que oculta imperfecciones con acabado natural.",
    image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=500&q=80"
  },
  {
    name: "Romand Better Than Palette",
    category: "makeup",
    price: 24990,
    stock: 11,
    description: "Paleta de sombras versátil con tonos mate y shimmer para cualquier look.",
    image: "https://images.unsplash.com/photo-1583241800109-a089c9eeae7b?w=500&q=80"
  },
  {
    name: "Too Cool For School Artclass Mascara",
    category: "makeup",
    price: 15990,
    stock: 16,
    description: "Máscara de pestañas que alarga y da volumen sin apelmazarse.",
    image: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=500&q=80"
  },

  // SUNCARE
  {
    name: "Beauty of Joseon Relief Sun SPF50+",
    category: "suncare",
    price: 21990,
    stock: 19,
    description: "Protector solar ligero con textura cremosa que no deja residuo blanco.",
    image: "https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=500&q=80"
  },
  {
    name: "Innisfree Daily UV Defense SPF36",
    category: "suncare",
    price: 17990,
    stock: 13,
    description: "Protector solar diario con extractos naturales que protege sin sensación pesada.",
    image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=500&q=80"
  },
  {
    name: "COSRX Aloe Soothing Sun Cream SPF50+",
    category: "suncare",
    price: 19990,
    stock: 15,
    description: "Crema solar calmante con aloe vera, ideal para pieles sensibles.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80"
  },
  {
    name: "Missha All Around Safe Block SPF50+",
    category: "suncare",
    price: 14990,
    stock: 20,
    description: "Protector solar multiusos que protege contra rayos UVA y UVB.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80"
  }
];

async function populateFirestore() {
  try {
    console.log('Iniciando carga de productos...');
    
    for (const product of products) {
      const docRef = await addDoc(collection(db, 'products'), product);
      console.log(`Producto agregado: ${product.name} (ID: ${docRef.id})`);
    }
    
    console.log('✅ Todos los productos fueron cargados exitosamente!');
  } catch (error) {
    console.error('Error al cargar productos:', error);
  }
}

populateFirestore();
