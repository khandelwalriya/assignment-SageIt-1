import { configureStore } from "@reduxjs/toolkit";
import ProductReducer from '../feature/Products/ProductsSlice';
import CategoryReducer from '../feature/Categories/CategorySlice';

export const store = configureStore({
    reducer:{
        categories:CategoryReducer,
        products:ProductReducer
    }
});