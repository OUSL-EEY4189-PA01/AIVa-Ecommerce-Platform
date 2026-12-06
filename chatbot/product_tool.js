import { z } from "zod";
import { tool } from "@langchain/core/tools";
import { queryProducts } from "./chromadb_store.js";

export const productInfoTool = tool(
    async ({ query }) => {
        const products = await queryProducts(query);

        return JSON.stringify({
            success: true,
            count: products.length,
            currency: "LKR",
            products: products.map((product) => ({
                ...product,
                currency: "LKR",
                priceLabel: `LKR ${Number(product.price).toLocaleString("en-LK")}`,
            })),
        });
    },
    {
        name: "product_info",
        description:
            "Retrieves skincare products relevant to the query. Product prices are in Sri Lankan Rupees (LKR); use the returned priceLabel exactly and never convert or relabel the price. Returns product details including name, brand, category, price, ingredients, benefits, and usage. For general questions, retrieve all products and answer using those results.",
        schema: z.object({
            query: z.string().describe("Natural language query about products"),
        }),
    }
);