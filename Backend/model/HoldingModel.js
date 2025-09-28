const { model } = require("mongoose");
const { HoldingSchema } = require("../schemas/HoldingSchema");  // <-- match name exactly

const HoldingModel = model("holding", HoldingSchema);

module.exports = { HoldingModel };
