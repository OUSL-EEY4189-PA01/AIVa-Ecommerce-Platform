import Product from '../models/productModel.js';

const FREE_SHIPPING_THRESHOLD = 5000;
const SHIPPING_FEE = 300;

export async function calculateOrderPricing(orderItems) {
    const products = await Product.find({
        _id: { $in: orderItems.map(item => item.product) },
    });
    const productsById = new Map(products.map(product => [product._id.toString(), product]));

    const normalizedItems = orderItems.map(item => {
        const product = productsById.get(item.product.toString());
        const quantity = Number(item.qty);

        if (!product) {
            const error = new Error(`Product ${item.name || item.product} not found`);
            error.statusCode = 404;
            throw error;
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            const error = new Error(`Invalid quantity for ${product.name}`);
            error.statusCode = 400;
            throw error;
        }

        if (product.stock < quantity) {
            const error = new Error(`Not enough stock for ${product.name}. Available: ${product.stock}`);
            error.statusCode = 400;
            throw error;
        }

        return {
            name: product.name,
            qty: quantity,
            image: product.image,
            price: product.price,
            product: product._id,
        };
    });

    const itemsPrice = normalizedItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shippingPrice = itemsPrice > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

    return {
        orderItems: normalizedItems,
        itemsPrice,
        shippingPrice,
        totalPrice: itemsPrice + shippingPrice,
    };
}