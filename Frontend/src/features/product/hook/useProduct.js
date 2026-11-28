import { createProduct, getSellerProduct, getAllProducts, getProductDetails, addProductVariants} from "../service/product.api.js"
import { useDispatch} from "react-redux";
import { setSellerProduct, setProducts } from "../state/product.slice";

const useProduct = () => {

    const dispatch = useDispatch()
     
    async function handleCreateProduct(formData) {
        const data = await createProduct(formData);
        return data.product
    }

    async function handlegetSellerProduct() {
        const data = await getSellerProduct();
        dispatch(setSellerProduct(data.products))
        return data.products
    }

    async function handlegetAllProducts() {
            const data = await getAllProducts();
        dispatch(setProducts(data.products))
    }

    async function handleGetProductDetails( productId) {
        const data = await getProductDetails(productId)
        
        return data.productDetails
    }

    async function handleCreateProductVariants(productId, paylaod) {
        const data = await addProductVariants(productId, paylaod)
        
        return data;
    }

    return {handleCreateProduct, handlegetSellerProduct, handlegetAllProducts , handleGetProductDetails, handleCreateProductVariants} 
}

export default useProduct