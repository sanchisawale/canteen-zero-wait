
const express = require('express');
const router = express.Router();

const FoodItem = require('../models/FoodItem');

// GET all food items
router.get('/', async (req, res) => {
  try {
    const foodItems = await FoodItem.find();

    res.status(200).json({
      success: true,
      count: foodItems.length,
      data: foodItems
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch food items',
      error: error.message
    });
  }
});

module.exports = router;
