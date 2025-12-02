import { createSlice , PayloadAction } from "@reduxjs/toolkit"


interface CounterState {
    value: number;
}

const initialState:CounterState ={
    value:10,
}

const counterSlice = createSlice({
    name:'counter',
    initialState,
    reducers:{
        // functions that a counter can do : increment, decrement , reset
        //redux follows immutability principle , and it internally uses immer library to handle immutability
        increment: (state) =>{
            state.value++;
        },
        amountAdded: (state , action:PayloadAction<number>) =>{
            state.value+=action.payload
        }
    }
})

export const {increment , amountAdded} = counterSlice.actions;
export default counterSlice.reducer;