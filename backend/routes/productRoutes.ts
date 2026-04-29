import express from "express";
import { addProductRoutes, editProduct, getProduct } from "../controller/products.ts";

const router = express.Router();

router.post('/reviews', addProductRoutes);
router.get('/reviews', getProduct);
router.put('/reviews', editProduct);

export default router;