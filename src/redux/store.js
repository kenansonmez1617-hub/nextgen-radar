import { configureStore } from "@reduxjs/toolkit";
import flightReducer from "./slices/flight-slice";
import detailReducer from "./slices/detail-slices";

const store = configureStore({
  reducer: { flightReducer, detailReducer },
});

export default store;
