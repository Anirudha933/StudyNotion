import { createSlice } from "@reduxjs/toolkit";

const initialstate={
    user:null,
}

const profileSlice=createSlice({
    name:"profile",
    initialState:initialstate,
    reducers:{
        profileuser:(state,action)=>{
            state.user=action.payload
        }
    }
})

export const {profileuser}=profileSlice.actions
export default profileSlice.reducer