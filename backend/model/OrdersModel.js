import mongoose from "mongoose";

import OrdersSchema from "../schemas/OrdersSchema.js";

const OrdersModel = new mongoose.model("order", OrdersSchema);

export default OrdersModel;