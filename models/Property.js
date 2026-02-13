const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: String,
    type: String,
    purpose: String,

    price: Number,
    rentPrice: Number,
    deposit: Number,

    status: { type: String, default: "available" },

    size: Number,
    description: String,

    amenities: [String],
    images: [String],

    location: {
      address: String,
      city: String,
      mapLink: String
    },

    featured: Boolean,
    extra: Object
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
