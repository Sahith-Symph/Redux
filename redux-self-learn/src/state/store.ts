import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/CounterSlice"
import { apiSlice } from "./features/dogs/dogs-api-slice";

export const store = configureStore({
    reducer:{
        counter: counterReducer,
        [apiSlice.reducerPath] : apiSlice.reducer
    },
    middleware: (getDefaultMidleware) =>{
    return getDefaultMidleware().concat(apiSlice.middleware);
    },
    devTools:true
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;