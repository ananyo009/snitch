import cartModel from "../model/cart.model.js";
import { getStockofProductVariant } from "../dao/product.dao.js";
import ProductModel from "../model/product.model.js";
import mongoose from "mongoose";

export const addToCart = async (req, res) => {
    const { productId, variantId } = req.params;
    const { quantity } = req.body;

    const product = await ProductModel.findOne({
        _id: productId,
        "variants._id": variantId
    });

    if (!product) {
        return res.status(404).json({
            message: "Product or variant not found",
            success: false
        })
    }

     const stock = await getStockofProductVariant(productId, variantId);

    const cart = (await cartModel.findOne({ user: req.user._id })) || 
        await cartModel.create({ user: req.user._id })
    
    const isAlreadyProductInCart = cart.items.some(item => item.product.toString() === productId && item.variant.toString() === variantId)

    if (isAlreadyProductInCart) {
        const qntycart = cart.items.find(item => item.product.toString()
            === productId && item.variant.toString() === variantId).quantity;
        if (quantity + qntycart > stock) {
            return res.status(400).json({
                message: `Cannot add ${quantity} items to cart. Only ${stock} items left in stock.`,
                success: false
            })
        }

        await cartModel.findOneAndUpdate(
            { user: req.user._id, "items.product": productId, "items.variant": variantId },
            { $inc: { "items.$.quantity": quantity } },
            { new: true }
        );

        return res.status(200).json({
            message: "cart updated successfully",
            success: true
        })
    }

    if(quantity > stock) {
        return res.status(400).json({
            message: `Cannot add ${quantity} items to cart. Only ${stock} items left in stock.`,
            success: false
        })
    }

    cart.items.push({
        product: productId,
        variant: variantId,
        quantity,
        price: product.price
    })

    await cart.save();

    return res.status(200).json({
        message: "cart updated successfully",
        success: true
    })

}

export const getCart = async (req, res) => {

    const user = req.user

    let cart = (await cartModel.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(user._id)
        },
      },
      { $unwind: { path: "$items" } },
      {
        $lookup: {
          from: "products",
          localField: "items.product",
          foreignField: "_id",
          as: "items.product",
        },
      },
      { $unwind: { path: "$items.product" } },
      {
        $unwind: { path: "$items.product.variants" },
      },
      {
        $match: {
          $expr: {
            $eq: ["$items.variant", "$items.product.variants._id"],
          },
        },
      },
      {
        $addFields: {
          itemPrice: {
            price: {
              $multiply: [
                "$items.quantity",
                "$items.product.variants.price.amount",
              ],
            },
            currency: "$items.product.variants.price.currency",
          },
        },
      },
      {
        $group: {
          _id: "$_id",
          totalPrice: { $sum: "$itemPrice.price" },
          currency: {
            $first: "$itemPrice.currency",
          },
          items: { $push: "$items" },
        },
      },
    ]))[0];

    if (!cart) {
        cart = await cartModel.create({ user: req.user._id })
    }

    return res.status(200).json({
        message: "Cart retrieved successfully",
        success: true,
        cart: cart
    })
}

export const updateCartQuantity = async (req, res) => {
    const { productId, variantId } = req.params;

    const product = await ProductModel.findOne({
        _id: productId,
        "variants._id": variantId
    });

    if (!product) {
        return res.status(404).json({
            message: "Product or variant not found",
            success: false
        })
    }

    const cart = await cartModel.findOne({ user: req.user._id });

    if (!cart) {
        return res.status(404).json({
            message: "Cart not found",
            success: false
        })
    }

    const stock = await getStockofProductVariant(productId, variantId);
    
    const ItemQuantityinCart = cart.items.find(item => item.product.toString() === productId && item.variant.toString() === variantId)?.quantity || 0;

    if (ItemQuantityinCart + 1 > stock) {
        return res.status(400).json({
            message: `Cannot increment quantity. Only ${stock} items left in stock.`,
            success: false
        })
    }

    await cartModel.findOneAndUpdate(
        { user: req.user._id, "items.product": productId, "items.variant": variantId },
        { $inc: { "items.$.quantity": 1 } },
        { new: true }
    );

    return res.status(200).json({
        message: "Cart updated successfully",
        success: true
    })  

}

export async function removeFromCart(req, res) {
    const { productId, variantId } = req.params;

    const product = await ProductModel.findOne({
        _id: productId,
        "variants._id": variantId
    })

    if (!product) {
        return res.status(404).json({
            message: "Product or variant not found",
            success: false
        })
    }

    const cart = await cartModel.findOne({ user: req.user._id });
    
    if (!cart) {
        return res.status(404).json({
            message: "Cart not found",
            success: false
        })
    }

    const stock = await getStockofProductVariant(productId, variantId);

    const getItemQuantityinCart = cart.items.find(item => item.product.toString() === productId && item.variant.toString() === variantId)?.quantity || 0;

    if (getItemQuantityinCart - 1 < 1) {
        return res.status(400).json({
            message: "Cannot decrement quantity below 1",
            success: false
        })
    }       

    await cartModel.findOneAndUpdate({
        user: req.user._id,
        "items.product": productId, 
        "items.variant": variantId
    }, {
        $inc: { "items.$.quantity": -1 }
    }, { new: true });  

    return res.status(200).json({
        message: "Cart updated successfully",
        success: true
    })

}

export const removeItemFromCart = async (req, res) => {
    
    const { productId, variantId } = req.params;

    const cart = await cartModel.findOne({ user: req.user._id });

    if (!cart) {
        return res.status(404).json({
            message: "Cart not found",
            success: false
        })
    }

    await cartModel.findOneAndUpdate({ user: req.user._id }, {
        $pull: { items: { product: productId, variant: variantId } }
    },
        {
        new:true
    })

   

     return res.status(200).json({
       message: "Cart deleted successfully",
       success: true,
     });
}