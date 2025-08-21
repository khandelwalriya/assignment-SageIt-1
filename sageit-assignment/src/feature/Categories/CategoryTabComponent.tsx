import React from "react";
import { selectCategories } from "./CategorySlice";
import { selectProducts, selectFilter, setFilter } from "../Products/ProductsSlice";
import { useSelector, useDispatch } from "react-redux";

const CategoryTabComponent : React.FC = () =>{
    const categories = useSelector(selectCategories);
    const products = useSelector(selectProducts);
    const filter = useSelector(selectFilter);
    const filteredProducts = filter=='all'? products : products.filter((item:any)=> item.type==filter)

    const dispatch= useDispatch()
    console.log(categories);
    return (
        <div className="max-width-1320">
                
                <div className="tabs">
                    {
                        categories.map((tab:any)=>
                                <div key={tab.id} onClick={()=>dispatch(setFilter(tab.name))}>
                                    {tab.name}
                                </div>
                        )
                    }
                </div>
                <div style={{display:'flex', flexWrap:'wrap', gap:'20px'}}>
                    {
                        filteredProducts.map((product:any)=>
                            <div className="product-description-box">
                                
                                <img src={product.image} height={400} width={312}/>
                                <div style={{fontWeight:"bold"}}>
                                    {product.name}
                                </div>
                                <div style={{display:"flex", justifyContent:"space-between"}}>
                                    <div className="gray-text">{product.type}</div>
                                    <div>{product.price}</div>
                                </div>
                            </div>
                        )
                    }
                </div>
                
        </div>
    )
};
export default CategoryTabComponent;