import fs from 'fs';
import path from 'path';

const filePath = path.resolve('src/config/db.json');

class ProductManagerFS {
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

    async getAll({ limit = 10, page = 1, query, sort }) {
        const db = await this._readFile();
        let products = db.products || [];

        if (query) {
            if (query === 'true' || query === 'false') {
                products = products.filter(p => p.status === (query === 'true'));
            } else {
                products = products.filter(p => p.category?.toLowerCase() === query.toLowerCase());
            }
        }

        if (sort) {
            products.sort((a, b) => sort === 'asc' ? a.price - b.price : b.price - a.price);
        }

        const totalDocs = products.length;
        const totalPages = Math.ceil(totalDocs / limit);
        const offset = (page - 1) * limit;
        const paginated = products.slice(offset, offset + parseInt(limit));

        return {
            docs: paginated,
            totalPages,
            page: parseInt(page),
            hasPrevPage: page > 1,
            hasNextPage: page < totalPages
        };
    }

    async getById(id) {
        const db = await this._readFile();
        return db.products.find(p => p._id === id) || null;
    }

    async create(productData) {
        const db = await this._readFile();
        const newProduct = {
            _id: String(Date.now()),
            ...productData,
            status: productData.status ?? true
        };
        db.products.push(newProduct);
        await this._writeFile(db);
        return newProduct;
    }

    async update(id, productData) {
        const db = await this._readFile();
        const index = db.products.findIndex(p => p._id === id);
        if (index === -1) return null;
        
        db.products[index] = { ...db.products[index], ...productData, _id: id };
        await this._writeFile(db);
        return db.products[index];
    }

    async delete(id) {
        const db = await this._readFile();
        db.products = db.products.filter(p => p._id !== id);
        await this._writeFile(db);
        return true;
    }
}

export const productManager = new ProductManagerFS();