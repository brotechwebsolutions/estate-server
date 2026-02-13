const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    propertyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property"
    },
    name: String,
    phone: String,
    message: String,
    status: { type: String, default: "new" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);
