
const mongoose = require('mongoose');

// Structure of each food item inside an order
const orderItemSchema = new mongoose.Schema(
  {
    foodItemId: {
      type: String,
      required: true
    },

    name: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    }
  },
  { _id: false }
);

// Main order structure
const orderSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true,
      trim: true
    },

    studentId: {
      type: String,
      required: true,
      trim: true
    },

    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items) => items.length > 0,
        message: 'An order must contain at least one food item.'
      }
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0
    },

    charges: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },

    pickupSlot: {
      id: {
        type: String,
        required: true
      },
      label: {
        type: String,
        required: true
      },
      window: {
        type: String,
        required: true
      }
    },

    qrZone: {
      type: String,
      default: null
    },

    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending'
    },

    orderStatus: {
      type: String,
      enum: [
        'awaiting_payment',
        'confirmed',
        'preparing',
        'ready',
        'completed',
        'cancelled'
      ],
      default: 'awaiting_payment'
    },

    token: {
      type: String,
      default: null
    },

    razorpayOrderId: {
      type: String,
      default: null
    },

    razorpayPaymentId: {
      type: String,
      default: null
    },

    paymentFailureReason: {
      type: String,
      default: null
    },

    paidAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Enforce unique pickup tokens only when a string token is assigned (allows multiple null tokens for pending orders)
orderSchema.index(
  { token: 1 },
  {
    unique: true,
    partialFilterExpression: { token: { $type: 'string' } }
  }
);

module.exports = mongoose.model('Order', orderSchema);
