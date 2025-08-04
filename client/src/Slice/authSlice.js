import { createSlice } from "@reduxjs/toolkit";

const initialstate={
    token:localStorage.getItem("token")?JSON.parse(localStorage.getItem("token")):null,
}

const authSlice=createSlice({
    name:"auth",
    initialState:initialstate,
    reducers:{
        settoken:(state,action)=>{
            state.token=action.payload
        }
    }
})

export const {settoken}=authSlice.actions
export default authSlice.reducer