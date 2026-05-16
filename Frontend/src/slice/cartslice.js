import { createSlice } from "@reduxjs/toolkit";

const initialState = localStorage.getItem("cart") ? JSON.parse(localStorage.getItem("cart")) : { cartItem: [] }

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addtocart: (state, action) => {
           
            const item = action.payload
            const exisitItem = state.cartItem.find((a) => a._id === item._id)
            if (exisitItem) {
                state.cartItem = state.cartItem.map((a) =>
                    a._id === exisitItem._id ? item : a
                )
            }
            else {
                state.cartItem = [...state.cartItem, item]
            }
             console.log(state.cartItem)

            //calculate item price
            state.itemPrice = state.cartItem.reduce(
                (acc,item)=> acc+ item.price * item.qty,
                0)


            //shipping price (if item.price >100 free shipping)
            state.shippingprice = state.itemPrice >100 ? 0 : 20                        //state.itemprice >if 100 (0) else 20 

            //GST price
            state.taxprice = Number(0.18 * state.itemPrice)

            //total price{}
            state.totalprice = 
            Number(state.itemPrice)+
            Number(state.shippingprice)+
            Number(state.taxprice)
            localStorage.setItem("cart", JSON.stringify(state))
        },
        removecart:(state,action)=>{
            state.cartItem = state.cartItem.filter((x)=>
                x._id !== action.payload)
   //calculate item price
            state.itemPrice = state.cartItem.reduce(
                (acc,item)=> acc+ item.price * item.qty,
                0)


            //shipping price (if item.price >100 free shipping)
            state.shippingprice = state.itemPrice >100 ? 0 : 20                        //state.itemprice >if 100 (0) else 20 

            //GST price
            state.taxprice = Number(0.18 * state.itemPrice)

            //total price{}
            state.totalprice = 
            Number(state.itemPrice)+
            Number(state.shippingprice)+
            Number(state.taxprice)
            localStorage.setItem("cart", JSON.stringify(state))


        }

    }
});

export const { addtocart,removecart } = cartSlice.actions
export default cartSlice.reducer;