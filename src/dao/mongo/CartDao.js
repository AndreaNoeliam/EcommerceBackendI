import { cartModel } from '../../models/cart.model.js';

class CartDaoMongo {
    async create() { return await cartModel.create({ products: [] }); }

    async getById(id) {
        // El populate expande la referencia del ID del producto trayendo el título, precio, etc.
        return await cartModel.findById(id).populate('products.product').lean();
    }

    async addProduct(cartId, productId) {
    const cart = await cartModel.findById(cartId);
    if (!cart) return null;

    // Forzamos el .toString() en ambas variables para evitar discrepancias de tipo
    const existingProduct = cart.products.find(p => p.product.toString() === productId.toString());
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.products.push({ product: productId, quantity: 1 });
    }
    
    return await cart.save();
}

    async removeProduct(cartId, productId) {
        return await cartModel.findByIdAndUpdate(
            cartId,
            { $pull: { products: { product: productId } } },
            { new: true }
        );
    }

    async updateCart(cartId, productsArray) {
        return await cartModel.findByIdAndUpdate(cartId, { products: productsArray }, { new: true });
    }

    async updateProductQuantity(cartId, productId, quantity) {
        return await cartModel.findOneAndUpdate(
            { _id: cartId, "products.product": productId },
            { $set: { "products.$.quantity": quantity } },
            { new: true }
        );
    }

    async clearCart(cartId) {
        return await cartModel.findByIdAndUpdate(cartId, { products: [] }, { new: true });
    }
}

export const cartDao = new CartDaoMongo();