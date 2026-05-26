import { Schema, model } from "mongoose";
import mongoosePaginate from 'mongoose-paginate-v2';

const productSchema = new Schema({
    title: {
        type: String,
        required: true,
        validate: {
            validator: (title) => {
                return title.length > 2
            },
            message: "se requiere que tenga mas de dos caracteres"
        }
    },
    description: String,
    price: Number,
    category: String,
    stock: Number,
    status: Boolean,
    code: {
        type: String,
        unique: true,
        required: true
    },
    thumbnails: {
        type: [String],
        default: []
    }
});

// Añadimos el plugin para manejar limit, page, filter, etc.
productSchema.plugin(mongoosePaginate);

export const productModel = model("products", productSchema);