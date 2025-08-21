import { createSlice  } from "@reduxjs/toolkit";

export interface Category {
    id:string,
    name:string
}
export interface Categories {
    items:Category[]
}
const initialState:Categories ={
   items:[{
        id:'1',
        name:'All'
   },
    {
        id:'2',
        name:'Hoodies'
    },
    {
        id:'3',
        name:'Jacket'
    },
    {
        id:'4',
        name:'Tshirts'
    }
    ]
}
const CategorySlice= createSlice({
    name:'categories',
    initialState,
    reducers:{
        setCategory(state,action) {
            state.items = action.payload
        }
    }
})
export const {setCategory}= CategorySlice.actions;
export const selectCategories = (state:any)=>state.categories.items;
export default CategorySlice.reducer;