import ProductsOverview from "../components/products/ProductsOverview.tsx";

const Product = () => {
    return(
        <div className="flex flex-col space-y-2">
            <div className="font-bold font-sans text-2xl text-gray-500">Product Management</div>

            <ProductsOverview></ProductsOverview>

        </div>
    );
};

export default Product;
