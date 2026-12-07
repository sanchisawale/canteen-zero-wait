
const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    category: {
      type: String,
      required: true,
      enum: [
        'breakfast',
        'meals',
        'snacks',
        'beverages',
        'desserts'
      ]
    },

    isVeg: {
      type: Boolean,
      required: true
    },

    prepTime: {
      type: Number,
      required: true,
      min: 1
    },

    isPopular: {
      type: Boolean,
      default: false
    },

    rating: {
      type: Number,
      default: 0
    },

    counter: {
      type: String,
      default: ''
    },

    image: {
      type: String,
      default: ''
    },

    ingredients: {
      type: [String],
      default: []
    },

    tags: {
      type: [String],
      default: []
    },

    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('FoodItem', foodItemSchema);
