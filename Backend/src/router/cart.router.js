import express from "express";
import validateCart from "../validator/cart.validtor.js";
import { addToCart, getCart, updateCartQuantity, removeFromCart, removeItemFromCart } from "../controller/cart.controller.js";
import { UserAuthenticate } from "../middleware/auth.middleware.js"
import { validateQuantityUpdate } from "../validator/cart.validtor.js";

const cartRouter = express.Router();


/**
 * @route POST /api/cart/add/:productId/variants/:variantId
 * @desc Add a product variant to the user's cart
 * @access Private
 * @body { quantity: Number }
 * @params { productId: String, variantId: String }
 * @returns { message: String, success: Boolean }
 */
cartRouter.post("/add/:productId/variants/:variantId", UserAuthenticate, validateCart, addToCart)


cartRouter.get("/getCart", UserAuthenticate, getCart)

/**
 * @router patch /api/cart/quantity/increment/:productId/:variantId
 * @desc Update the quantity of a product variant in the user's cart
 * @accesss private
 * @arguments { productId: String, variantId: String }
 */

cartRouter.patch("/quantity/increment/:productId/:variantId", UserAuthenticate, validateQuantityUpdate, updateCartQuantity)

cartRouter.patch("/quantity/decrement/:productId/:variantId", UserAuthenticate, validateQuantityUpdate, removeFromCart) 

cartRouter.patch("/remove/:productId/:variantId", UserAuthenticate,validateQuantityUpdate, removeItemFromCart)

export default cartRouter;