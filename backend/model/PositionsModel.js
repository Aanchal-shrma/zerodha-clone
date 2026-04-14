import mongoose from "mongoose";

import PositionsSchema from "../schemas/PositionsSchema.js";

const PositionsModel = new mongoose.model("position", PositionsSchema);

export default PositionsModel;