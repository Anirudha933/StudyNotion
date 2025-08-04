import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast"

const initialstate={
    totalItems:localStorage.getItem("totalItems")?JSON.parse(localStorage.getItem("totalItems")):0,
}

const cartSlice=createSlice({
    name:"cart",
    initialState:initialstate,
    reducers:{
        setTotalItems:(state,action)=>{
            state.totalItems=action.payload
        },
        addToCart:(state,action)=>{
            state.totalItems+=action.payload
            localStorage.setItem("totalItems",JSON.stringify(state.totalItems))
            toast.success("Item added to cart")
        },
        removeFromCart:(state,action)=>{
            state.totalItems-=action.payload
            localStorage.setItem("totalItems",JSON.stringify(state.totalItems))
            toast.success("Item removed from cart")
        },
        resetCart:(state)=>{
            state.totalItems=0
            localStorage.setItem("totalItems",JSON.stringify(state.totalItems))
            toast.success("Cart reset successfully")
        }
    }
})

export const {setTotalItems,addToCart,removeFromCart,resetCart}=cartSlice.actions
export default cartSlice.reducer