import axios from "axios";

const cartApi = axios.create({
    baseURL: "/api/cart",
    withCredentials: true,
})

export async function addItem(productId, variantId, quantity = 1) {
    const response = await cartApi.post(`/add/${productId}/variants/${variantId}`, { quantity });
    return response.data;
}

export async function getCartItems() {
    const response = await cartApi.get("/getCart");
    // console.log(response.data);
    return response.data;
}

export async function updateCartItemQuantity(productId, variantId) {
    const response = await cartApi.patch(`/quantity/increment/${productId}/${variantId}`);

    return response.data;
} 

export async function decrementCartItemQuantity(productId, variantId) {
    const response = await cartApi.patch(`/quantity/decrement/${productId}/${variantId}`);
    return response.data;
}

export async function removeCartItem(productId, variantId) {
    const response = await cartApi.patch(`/remove/${productId}/${variantId}`);
    return response.data;
}
