import mongoose from 'mongoose';
import { productModel } from './src/models/product.model.js';

// Conexión a tu base de datos local
const MONGO_URI = 'mongodb://127.0.0.1:27017/ecommerce';

const generarProductos = () => {
    const productos = [];
    const categorias = ['Anillos', 'Collares', 'Pulseras', 'Aros'];
    const conceptos = ['Energía', 'Femenidad', 'Coherencia', 'Luz', 'Fuerza', 'Esencia', 'Universo', 'Calma'];
    const materiales = ['Plata', 'Oro', 'Acero', 'Piedra Luna', 'Cuarzo'];

    for (let i = 1; i <= 100; i++) {
        const categoria = categorias[Math.floor(Math.random() * categorias.length)];
        const concepto = conceptos[Math.floor(Math.random() * conceptos.length)];
        const material = materiales[Math.floor(Math.random() * materiales.length)];
        
        productos.push({
            title: `${categoria.slice(0, -1)} ${concepto} ${material}`,
            description: `Accesorio de alta calidad diseñado con acabados finos, ideal para canalizar tu ${concepto.toLowerCase()}.`,
            code: `PROD-CODE-${1000 + i}`,
            price: Math.floor(Math.random() * (12000 - 2500 + 1)) + 2500, // Precios entre 2500 y 12000
            status: Math.random() > 0.1, // 90% de probabilidad de estar disponible
            stock: Math.floor(Math.random() * 50) + 5, // Stock entre 5 y 55 unidades
            category: categoria,
            thumbnails: []
        });
    }
    return productos;
};

async function seedDB() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Conectado a MongoDB para la carga masiva...');

        // Opcional: Borra los productos anteriores para no duplicar si corres el script de nuevo
        await productModel.deleteMany({});
        console.log('Colección previa limpiada.');

        const productosNuevos = generarProductos();
        await productModel.insertMany(productosNuevos);
        
        console.log('¡Éxito! Se han inyectado 100 productos en la base de datos local.');
    } catch (error) {
        console.error('Error durante la carga masiva:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Conexión cerrada de forma segura.');
        process.exit(0);
    }
}

seedDB();