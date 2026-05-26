import { Router } from 'express';
import { cartDao } from '../dao/mongo/CartDao.js';

const router = Router();

router.post('/', async (req, res) => {
    try {
        const newCart = await cartDao.create();
        res.status(201).json({ status: "success", payload: newCart });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.get('/:cid', async (req, res) => {
    try {
        const cart = await cartDao.getById(req.params.cid);
        if (!cart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });
        res.json({ status: "success", payload: cart.products });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.post('/:cid/products/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        // Ejecuta tu método del DAO que reparamos con el .toString()
        const updatedCart = await cartService.addProduct(cid, pid); 
        
        if (!updatedCart) return res.status(404).json({ status: "error", message: "Carrito no encontrado" });

        // IMPORTANTE: Devolvemos el JSON con el carrito actualizado
        return res.status(200).json({ status: "success", products: updatedCart.products });
    } catch (error) {
        return res.status(500).json({ status: "error", error: error.message });
    }
});

router.delete('/:cid/products/:pid', async (req, res) => {
    try {
        const result = await cartDao.removeProduct(req.params.cid, req.params.pid);
        res.json({ status: "success", payload: result });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.put('/:cid', async (req, res) => {
    try {
        const result = await cartDao.updateCart(req.params.cid, req.body.products);
        res.json({ status: "success", payload: result });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.put('/:cid/products/:pid', async (req, res) => {
    try {
        const { quantity } = req.body;
        const result = await cartDao.updateProductQuantity(req.params.cid, req.params.pid, quantity);
        res.json({ status: "success", payload: result });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

router.delete('/:cid', async (req, res) => {
    try {
        const result = await cartDao.clearCart(req.params.cid);
        res.json({ status: "success", message: "Carrito vaciado por completo", payload: result });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

export default router;