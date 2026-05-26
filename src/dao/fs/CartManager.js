import fs from 'fs';
import path from 'path';

const filePath = path.resolve('src/config/db.json');

class CartManagerFS {
    async _readFile() {
        try {
            const data = await fs.promises.readFile(filePath, 'utf-8');
            return JSON.parse(data || '{"products":[],"carts":[]}');
        } catch (error) {
            return { products: [], carts: [] };
        }
    }

    async _writeFile(data) {
        await fs.promises.writeFile(filePath, JSON.stringify(data, null, 2));
    }

    async create() {
        const db = await this._readFile();
        const newCart = { _id: String(Date.now()), products: [] };
        db.carts.push(newCart);
        await this._writeFile(db);
        return newCart;
    }

    async getById(id) {
        const db = await this._readFile();
        const cart = db.carts.find(c => c._id === id);
        if (!cart) return null;

        const populatedProducts = cart.products.map(item => {
            const fullProduct = db.products.find(p => p._id === item.product);
            return { 
                product: fullProduct || { _id: item.product, title: "No disponible", price: 0 }, 
                quantity: item.quantity 
            };
        });

        return { ...cart, products: populatedProducts };
    }

    async addProduct(cartId, productId) {
        const db = await this._readFile();
        const cart = db.carts.find(c => c._id === cartId);
        if (!cart) return null;

        const existingProduct = cart.products.find(p => p.product === productId);
        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.products.push({ product: productId, quantity: 1 });
        }
        await this._writeFile(db);
        return cart;
    }

    async removeProduct(cartId, productId) {
        const db = await this._readFile();
        const cart = db.carts.find(c => c._id === cartId);
        if (!cart) return null;

        cart.products = cart.products.filter(p => p.product !== productId);
        await this._writeFile(db);
        return cart;
    }

    async updateCart(cartId, productsArray) {
        const db = await this._readFile();
        const cart = db.carts.find(c => c._id === cartId);
        if (!cart) return null;

        cart.products = productsArray;
        await this._writeFile(db);
        return cart;
    }

    async updateProductQuantity(cartId, productId, quantity) {
        const db = await this._readFile();
        const cart = db.carts.find(c => c._id === cartId);
        if (!cart) return null;

        const product = cart.products.find(p => p.product === productId);
        if (product) product.quantity = quantity;

        await this._writeFile(db);
        return cart;
    }

    async clearCart(cartId) {
        const db = await this._readFile();
        const cart = db.carts.find(c => c._id === cartId);
        if (!cart) return null;

        cart.products = [];
        await this._writeFile(db);
        return cart;
    }
}

export const cartManager = new CartManagerFS();