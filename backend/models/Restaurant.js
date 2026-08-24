const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Restaurant name is required"],
      trim: true,
    },

    cuisine: {
      type: String,
      required: [true, "Cuisine is required"],
      trim: true,
    },

    rating: {
      type: Number,
      required: true,
      min: [0, "Rating cannot be negative"],
      max: [5, "Rating cannot be greater than 5"],
    },

    isOpen: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Restaurant = mongoose.model("Restaurant", restaurantSchema);

module.exports = Restaurant;