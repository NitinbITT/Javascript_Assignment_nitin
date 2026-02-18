import { configureStore } from "@reduxjs/toolkit";
import reducer from "./CounterSlice.js"
const Store=configureStore({
    reducer:{
        counter:reducer
    }
})

export default Store
