import { validationResult, body, param } from "express-validator"


const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}


const validateCart = [
    param("productId").isMongoId().withMessage("Invalid productId"),
    param("variantId").optional().isMongoId().withMessage("Invalid variantId"),
    body("quantity").isInt({ min: 1 }).withMessage("Quantity must be a positive integer"),

    validateRequest
]

export const validateQuantityUpdate = [
    param("productId").isMongoId().withMessage("Invalid productId"),
    param("variantId").isMongoId().withMessage("Invalid variantId"),
    validateRequest
]

export default validateCart;