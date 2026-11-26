import { configureStore } from '@reduxjs/toolkit';
import styleReducer from './styleSlice';
import mainReducer from './mainSlice';
import authSlice from './authSlice';
import openAiSlice from './openAiSlice';

import usersSlice from "./users/usersSlice";
import rolesSlice from "./roles/rolesSlice";
import permissionsSlice from "./permissions/permissionsSlice";
import customer_addressesSlice from "./customer_addresses/customer_addressesSlice";
import restaurantsSlice from "./restaurants/restaurantsSlice";
import restaurant_opening_hoursSlice from "./restaurant_opening_hours/restaurant_opening_hoursSlice";
import food_categoriesSlice from "./food_categories/food_categoriesSlice";
import menu_itemsSlice from "./menu_items/menu_itemsSlice";
import cartsSlice from "./carts/cartsSlice";
import cart_itemsSlice from "./cart_items/cart_itemsSlice";
import driversSlice from "./drivers/driversSlice";
import ordersSlice from "./orders/ordersSlice";
import order_itemsSlice from "./order_items/order_itemsSlice";
import order_status_eventsSlice from "./order_status_events/order_status_eventsSlice";
import reviewsSlice from "./reviews/reviewsSlice";
import restaurant_payoutsSlice from "./restaurant_payouts/restaurant_payoutsSlice";
import driver_earningsSlice from "./driver_earnings/driver_earningsSlice";
import platform_feesSlice from "./platform_fees/platform_feesSlice";

export const store = configureStore({
  reducer: {
    style: styleReducer,
    main: mainReducer,
    auth: authSlice,
    openAi: openAiSlice,

users: usersSlice,
roles: rolesSlice,
permissions: permissionsSlice,
customer_addresses: customer_addressesSlice,
restaurants: restaurantsSlice,
restaurant_opening_hours: restaurant_opening_hoursSlice,
food_categories: food_categoriesSlice,
menu_items: menu_itemsSlice,
carts: cartsSlice,
cart_items: cart_itemsSlice,
drivers: driversSlice,
orders: ordersSlice,
order_items: order_itemsSlice,
order_status_events: order_status_eventsSlice,
reviews: reviewsSlice,
restaurant_payouts: restaurant_payoutsSlice,
driver_earnings: driver_earningsSlice,
platform_fees: platform_feesSlice,
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
