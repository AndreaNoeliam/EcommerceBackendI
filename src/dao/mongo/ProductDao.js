import { productModel } from '../../models/product.model.js';

class ProductDaoMongo {
    async getAll({ limit = 10, page = 1, query, sort }) {
        let filter = {};
        if (query) {
            if (query === 'true' || query === 'false') {
                filter.status = query === 'true';
            } else {
                filter.category = query;
            }
        }

        const options = {
            limit: parseInt(limit),
            page: parseInt(page),
            lean: true
        };

        if (sort) {
            options.sort = { price: sort === 'asc' ? 1 : -1 };
        }

        return await productModel.paginate(filter, options);
    }

    async getById(id) {
        return await productModel.findById(id).lean();
    }

    async create(productData) {
        return await productModel.create(productData);
    }

    async update(id, productData) {
        return await productModel.findByIdAndUpdate(id, productData, { new: true });
    }

    async delete(id) {
        return await productModel.findByIdAndDelete(id);
    }
}

export const productDao = new ProductDaoMongo();