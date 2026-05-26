import { Router } from 'express';
import { productDao } from '../dao/mongo/ProductDao.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        let { limit = 10, page = 1, query, sort } = req.query;
        const result = await productDao.getAll({ limit, page, query, sort });

        const baseUrl = `${req.protocol}://${req.get('host')}/api/products`;
        
        res.json({
            status: "success",
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.hasPrevPage ? result.page - 1 : null,
            nextPage: result.hasNextPage ? result.page + 1 : null,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: result.hasPrevPage ? `${baseUrl}?page=${result.page - 1}&limit=${limit}${sort ? `&sort=${sort}` : ''}${query ? `&query=${query}` : ''}` : null,
            nextLink: result.hasNextPage ? `${baseUrl}?page=${result.page + 1}&limit=${limit}${sort ? `&sort=${sort}` : ''}${query ? `&query=${query}` : ''}` : null
        });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.get('/:pid', async (req, res) => {
    try {
        const product = await productDao.getById(req.params.pid);
        if (!product) return res.status(404).json({ status: "error", message: "Producto no encontrado" });
        res.json({ status: "success", payload: product });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const newProduct = await productDao.create(req.body);
        // Aquí disparamos WebSocket para actualización en tiempo real si está configurado en app.js
        req.io.emit('product_updated', { action: 'create', product: newProduct });
        res.status(201).json({ status: "success", payload: newProduct });
    } catch (error) {
        res.status(400).json({ status: "error", message: error.message });
    }
});

router.put('/:pid', async (req, res) => {
    try {
        const updated = await productDao.update(req.params.pid, req.body);
        req.io.emit('product_updated', { action: 'update', product: updated });
        res.json({ status: "success", payload: updated });
    } catch (error) {
        res.status(400).json({ status: "error", message: error.message });
    }
});

router.delete('/:pid', async (req, res) => {
    try {
        await productDao.delete(req.params.pid);
        req.io.emit('product_updated', { action: 'delete', id: req.params.pid });
        res.json({ status: "success", message: "Producto eliminado con éxito" });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

export default router;