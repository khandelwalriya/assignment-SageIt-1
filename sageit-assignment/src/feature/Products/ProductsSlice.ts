import { createSlice  } from "@reduxjs/toolkit";
import image4 from '../../assets/productimages/p4.svg';
import image1 from '../../assets/productimages/p1.svg';
import image2 from '.././../assets/productimages/p2.svg';
import image3 from '.././../assets/productimages/p3.svg';
import image5 from '.././../assets/productimages/p5.svg';

export interface Product {
    id:string,
    name:string,
    image:string,
    price:string,
    oldPrice:string,
    type:string,
    status?:'hot'|'sale'
}
export interface ProductStates {
    items:Product[],
    filter:string
   
}
const initialState:ProductStates ={
   items:[
    {
        id:'1a',
        name:'brown-dress',
        image:image1,
        price:'160$',
        oldPrice:'130$',
        type:'dress'
    },
    {
        id:'2',
        name:'black blazer',
        image:image2,
        price:'160$',
        oldPrice:'130$',
        type:'jacket',
        status:'sale'
    },
    {
        id:'3',
        name:'gray white hoodie',
        image:image3,
        price:'100$',
        oldPrice:'130$',
        type:'hoodies',
        status:'hot'
    },
    {
        id:'4',
        name:'red dress',
        image:image4,
        price:'360$',
        oldPrice:'130$',
        type:'dress'
    },
    {
        id:'5',
        name:'tshirt',
        image:image5,
        price:'130$',
        oldPrice:'180$',
        type:'dress'
    },
   ],
   filter:'all'
}
const ProductSlice= createSlice({
    name:'products',
    initialState,
    reducers:{
        setProducts(state,action) {
            state.items = action.payload
        },
        setFilter(state,action) {
            state.filter = action.payload
        }
    }
})
export const {setProducts, setFilter}= ProductSlice.actions;
export const selectProducts = (state:any) => state.products.items;
export const selectFilter = (state:any)=> state.products.filter;
export default ProductSlice.reducer;