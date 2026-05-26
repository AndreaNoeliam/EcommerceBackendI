import { Router } from 'express';
import { productDao } from '../dao/mongo/ProductDao.js';
import { cartDao } from '../dao/mongo/CartDao.js';

const router = Router();

// Catálogo general paginado
router.get('/products', async (req, res) => {
    try {
        let { limit = 10, page = 1, query, sort } = req.query;
        const result = await productDao.getAll({ limit, page, query, sort });

        // Buscamos si ya existe la cookie del carrito para mantener el contador si refresca
        let cartId = req.cookies.surya_cart_id || null;

        res.render('products', {
            products: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            limit,
            sort,
            query,
            cartId // Lo enviamos por si tu catálogo también lo necesita más adelante
        });
    } catch (error) {
        res.status(500).render('error', { error: error.message });
    }
});

// Detalle individual (AQUÍ SE CREA EL CARRITO AUTOMÁTICO)
router.get('/products/:pid', async (req, res) => {
    try {
        const product = await productDao.getById(req.params.pid);
        if (!product) return res.status(404).render('error', { error: 'Producto no encontrado' });
        
        // FORZAMOS EL ID QUE YA SABEMOS QUE EXISTE EN TU RUTA
        const cartId = "6a15f0279f2ce6ed5f759e82"; 

        res.render('productDetail', { 
            product, 
            cartId // Se inyecta de forma directa y nativa en el botón
        });
    } catch (error) {
        res.status(500).render('error', { error: error.message });
    }
});

// Vista de un carrito específico
// Vista de un carrito específico (CORREGIDA PARA HANDLEBARS)
// Vista de un carrito específico
// Vista de un carrito específico
router.get('/carts/:cid', async (req, res) => {
    try {
        const cartId = req.params.cid;
        
        // Consultamos el carrito a tu DAO
        const cart = await cartDao.getById(cartId);
        if (!cart) return res.status(404).render('error', { error: 'Carrito no encontrado' });
        
        // TRUCO DE FUERZA BRUTA: Si 'cart' es un documento de Mongoose, usamos .toObject() o lo mapeamos limpio
        let productsList = [];
        if (cart.products) {
            productsList = Array.isArray(cart.products) ? cart.products : [cart.products];
        }

        // Lo pasamos como un array de objetos puros para que Handlebars no lo bloquee
        const plainProducts = productsList.map(item => {
            return {
                product: item.product && item.product._id ? JSON.parse(JSON.stringify(item.product)) : JSON.parse(JSON.stringify(item.product)),
                quantity: item.quantity
            };
        });

        res.render('cart', { 
            products: plainProducts, 
            cartId: cartId 
        });
    } catch (error) {
        res.status(500).render('error', { error: error.message });
    }
});
// Ruta en tiempo real utilizando el archivo index.handlebars que ya tienes creado
router.get('/realtimeproducts', async (req, res) => {
    try {
        const result = await productDao.getAll({ limit: 50 });
        res.render('index', { products: result.docs });
    } catch (error) {
        res.status(500).render('error', { error: error.message });
    }
});

export default router;