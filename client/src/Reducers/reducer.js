import combineReducers from "combine-reducers";
import authReducer from "../Slice/authSlice";
import profileReducer from "../Slice/profileSlice";
import cartReducer from "../Slice/cartSlice";
   
const rootReducer=combineReducers({
    auth:authReducer,
    profile:profileReducer,
    cart:cartReducer,
})

export default rootReducer