

const express = require('express');
const router = express.Router();

const Order = require('../models/Order');
const FoodItem = require('../models/FoodItem');

// Available pickup slots
const PICKUP_SLOTS = [
  {
    id: 'asap',
    label: 'Express ASAP',
    window: 'Ready in ~10–12 mins'
  },
  {
    id: 'slot-1215',
    label: '12:15 PM – 12:30 PM',
    window: 'Midday Break'
  },
  {
    id: 'slot-1230',
    label: '12:30 PM – 12:45 PM',
    window: 'Peak Lunch Window'
  },
  {
    id: 'slot-1245',
    label: '12:45 PM – 1:00 PM',
    window: 'Late Lunch'
  },
  {
    id: 'slot-1300',
    label: '1:00 PM – 1:15 PM',
    window: 'Afternoon Slot'
  }
];

// POST - Create a new pending order
router.post('/', async (req, res) => {
  try {
    const {
      studentName,
      studentId,
      items,
      pickupSlotId,
      qrZone
    } = req.body;

    // 1. Validate student details
    if (
      typeof studentName !== 'string' ||
      studentName.trim().length < 2
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid student name.'
      });
    }

    if (
      typeof studentId !== 'string' ||
      !/^[a-zA-Z0-9/_-]{3,}$/.test(studentId.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid student ID.'
      });
    }

    // 2. Validate cart items
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Your order must contain at least one food item.'
      });
    }

    const hasInvalidItem = items.some(
      (item) =>
        !item ||
        typeof item.id !== 'string' ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
    );

    if (hasInvalidItem) {
      return res.status(400).json({
        success: false,
        message: 'Invalid food item or quantity.'
      });
    }

    // Prevent duplicate food item IDs in the request
    const foodIds = items.map((item) => item.id);
    const uniqueFoodIds = [...new Set(foodIds)];

    if (uniqueFoodIds.length !== foodIds.length) {
      return res.status(400).json({
        success: false,
        message: 'Duplicate food items are not allowed.'
      });
    }

    // 3. Validate pickup slot
    const selectedSlot = PICKUP_SLOTS.find(
      (slot) => slot.id === pickupSlotId
    );

    if (!selectedSlot) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid pickup slot.'
      });
    }

    // 4. Fetch current food details and prices from MongoDB
    const foodItems = await FoodItem.find({
      id: { $in: uniqueFoodIds },
      isAvailable: true
    });

    if (foodItems.length !== uniqueFoodIds.length) {
      return res.status(400).json({
        success: false,
        message: 'One or more food items are unavailable.'
      });
    }

    // 5. Build order items using trusted database prices
    const orderItems = items.map((cartItem) => {
      const food = foodItems.find(
        (entry) => entry.id === cartItem.id
      );

      return {
        foodItemId: food.id,
        name: food.name,
        price: food.price,
        quantity: cartItem.quantity
      };
    });

    // 6. Calculate total on the backend
    const subtotal = orderItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const charges = 0;
    const totalAmount = subtotal + charges;

    // 7. Save a pending order in MongoDB
    const newOrder = await Order.create({
      studentName: studentName.trim(),
      studentId: studentId.trim(),
      items: orderItems,
      subtotal,
      charges,
      totalAmount,
      pickupSlot: selectedSlot,
      qrZone:
        typeof qrZone === 'string' && qrZone.trim()
          ? qrZone.trim()
          : null,
      paymentStatus: 'pending',
      orderStatus: 'awaiting_payment',
      token: null
    });

    // 8. Send response
    res.status(201).json({
      success: true,
      message: 'Pending order created successfully.',
      data: newOrder
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create order.',
      error: error.message
    });
  }
});
// GET - Fetch a single order by ID
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.'
      });
    }

    res.status(200).json({
      success: true,
      data: order
    });

  } catch  {
    res.status(400).json({
      success: false,
      message: 'Invalid order ID.'
    });
  }
});

// PATCH - Update order status (Admin/Kitchen only)
router.patch('/:id/status', async (req, res) => {
  try {
    // Verify admin API key
    const adminKey = req.headers['x-admin-key'];

    if (!process.env.ADMIN_API_KEY || adminKey !== process.env.ADMIN_API_KEY) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized access.'
      });
    }

    const { status } = req.body;

    const allowedTransitions = {
      confirmed: ['preparing', 'cancelled'],
      preparing: ['ready', 'cancelled'],
      ready: ['completed'],
      completed: [],
      cancelled: []
    };

    if (!allowedTransitions[status] && status !== 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status.'
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.'
      });
    }

    // Only paid orders can enter the kitchen workflow
    if (order.paymentStatus !== 'paid') {
      return res.status(400).json({
        success: false,
        message: 'Only paid orders can be processed.'
      });
    }

    const allowedNext = allowedTransitions[order.orderStatus] || [];

    if (!allowedNext.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot change order from ${order.orderStatus} to ${status}.`
      });
    }

    order.orderStatus = status;
    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully.',
      data: order
    });

  } catch  {
    res.status(400).json({
      success: false,
      message: 'Unable to update order status.'
    });
  }
});
// GET - Fetch all orders (Admin/Kitchen only)
router.get('/', async (req, res) => {
  try {
    const adminKey = req.headers['x-admin-key'];

    if (!process.env.ADMIN_API_KEY || adminKey !== process.env.ADMIN_API_KEY) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized access.'
      });
    }

    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });

  } catch  {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders.'
    });
  }
});
module.exports = router;
