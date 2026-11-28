import { useDispatch } from "react-redux";
import { setCart } from "../state/cart.slice.js";
import { addItem, getCartItems, updateCartItemQuantity, decrementCartItemQuantity, removeCartItem } from "../service/cart.api.js";

const useCart = () => {
    const dispatch = useDispatch();

    async function handleAddToCartItem({ productId, variantId, quantity = 1 }) {
        if (!productId || !variantId || quantity < 1) {
            throw new Error("A valid product variant and quantity are required.");
        }

        const data = await addItem(productId, variantId, quantity);

        await handleGetCartItems();

        return data;
    }

    async function handleGetCartItems() {
        try {
            const data = await getCartItems();
            console.log(data);
            dispatch(setCart(data.cart || { items: [] }));
            return data;
        } catch (err) {
            console.error("Failed to fetch cart items", err);
            throw err;
        }
    }

    async function handleUpdateQuantity(productId, variantId) {
        const data = await updateCartItemQuantity(productId, variantId);
        await handleGetCartItems();
        return data;
    }

    async function handleDecrementQuantity(productId, variantId) {
        const data = await decrementCartItemQuantity(productId, variantId);
        await handleGetCartItems();
        return data;
    }

    async function handleRemoveCartItem(productId, variantId) {
        const data = await removeCartItem(productId, variantId);
        await handleGetCartItems();
        return data;
    }

    return {
        handleAddToCartItem,
        handleGetCartItems,
        handleUpdateQuantity,
        handleDecrementQuantity,
        handleRemoveCartItem
    };
}

export default useCart;