import mongoose from "mongoose";

import HoldingsSchema from "../schemas/HoldingsSchema.js";

const HoldingsModel = new mongoose.model("holding", HoldingsSchema);

export default HoldingsModel;