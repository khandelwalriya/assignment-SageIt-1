import React from "react";
import { selectProducts } from "./ProductsSlice";
import { useSelector } from "react-redux";
const ProductListComponent : React.FC = () =>{
    const products = useSelector(selectProducts);
    console.log(products);
    return (
        <div className="products-image-container max-width-1320">
            <div className="text">Explore new and popular styles</div>
            <div className="product-images">
                <div className="large-image">
                    <img src={products[0].image}/>
                </div>
                <div className="small-image-grid">
                    {
                        products.map((product:any, index:any)=>
                                index!=0 &&
                                <div key={product.id}>
                                    {product.name}
                                    <img src={product.image}/>
                                    <div className={`status-badge ${product.status=='hot'? "hot": 'sale'}` }>{product.status}</div>
                                </div>
                            
                            
                        
                        )
                    }
                </div>
                
            </div>
        </div>
    )
};
export default ProductListComponent;