const crypto = require('crypto');
const express = require('express');
const mongoose = require('mongoose');
const Razorpay = require('razorpay');

const Order = require('../models/Order');

const router = express.Router();

const TOKEN_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

function getRazorpayClient() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return null;
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret
  });
}

function verifyRazorpaySignature(razorpayOrderId, razorpayPaymentId, signature, secret) {
  const payload = `${razorpayOrderId}|${razorpayPaymentId}`;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');

  const expectedBuffer = Buffer.from(expected, 'utf8');
  const receivedBuffer = Buffer.from(signature, 'utf8');

  if (expectedBuffer.length !== receivedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuffer, receivedBuffer);
}

async function generateUniquePickupToken() {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    let suffix = '';
    for (let i = 0; i < 4; i += 1) {
      suffix += TOKEN_ALPHABET[crypto.randomInt(0, TOKEN_ALPHABET.length)];
    }

    const candidate = `CZW-${suffix}`;
    const exists = await Order.exists({ token: candidate });

    if (!exists) {
      return candidate;
    }
  }

  throw new Error('Unable to generate a unique pickup token.');
}

// POST - Create a Razorpay Test Mode order for an existing pending Order
router.post('/create-order', async (req, res) => {
  try {
    const { orderId } = req.body || {};

    if (!orderId || !mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid order ID.'
      });
    }

    const razorpay = getRazorpayClient();
    if (!razorpay) {
      return res.status(500).json({
        success: false,
        message: 'Razorpay credentials are not configured on the server.'
      });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.'
      });
    }

    if (order.paymentStatus === 'paid' || order.token) {
      return res.status(409).json({
        success: false,
        message: 'This order has already been paid and confirmed.'
      });
    }

    if (order.orderStatus !== 'awaiting_payment') {
      return res.status(400).json({
        success: false,
        message: `Cannot initiate payment for order in status "${order.orderStatus}".`
      });
    }

    const amountInPaise = Math.round(order.totalAmount * 100);
    if (!Number.isInteger(amountInPaise) || amountInPaise <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order total amount.'
      });
    }

    const razorpayOrder = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: `czw_${order._id.toString()}`,
      notes: {
        orderId: order._id.toString(),
        studentId: order.studentId,
        pickupSlotId: order.pickupSlot.id
      }
    });

    order.razorpayOrderId = razorpayOrder.id;
    order.paymentStatus = 'pending';
    order.paymentFailureReason = null;
    await order.save();

    return res.status(200).json({
      success: true,
      data: {
        orderId: order._id,
        keyId: process.env.RAZORPAY_KEY_ID,
        razorpayOrderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        prefill: {
          name: order.studentName
        }
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to create Razorpay payment order.',
      error: error.message
    });
  }
});

// POST - Verify Razorpay payment signature and confirm order atomically
router.post('/verify', async (req, res) => {
  try {
    const {
      orderId,
      razorpay_order_id: razorpayOrderId,
      razorpay_payment_id: razorpayPaymentId,
      razorpay_signature: razorpaySignature
    } = req.body || {};

    if (!orderId || !mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid order ID.'
      });
    }

    if (
      typeof razorpayOrderId !== 'string' ||
      !razorpayOrderId.trim() ||
      typeof razorpayPaymentId !== 'string' ||
      !razorpayPaymentId.trim() ||
      typeof razorpaySignature !== 'string' ||
      !razorpaySignature.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Missing Razorpay payment verification fields.'
      });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return res.status(500).json({
        success: false,
        message: 'Razorpay credentials are not configured on the server.'
      });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.'
      });
    }

    // Prevent duplicate verification and duplicate token generation
    if (
      order.paymentStatus === 'paid' ||
      order.orderStatus === 'confirmed' ||
      order.token
    ) {
      return res.status(409).json({
        success: false,
        message: 'Payment for this order has already been verified.'
      });
    }

    if (order.orderStatus !== 'awaiting_payment') {
      return res.status(400).json({
        success: false,
        message: `Order cannot be confirmed from status "${order.orderStatus}".`
      });
    }

    if (!order.razorpayOrderId || order.razorpayOrderId !== razorpayOrderId.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Razorpay order ID mismatch.'
      });
    }

    // Prevent reusing the same Razorpay payment ID across different orders
    const reusedPayment = await Order.exists({
      razorpayPaymentId: razorpayPaymentId.trim(),
      _id: { $ne: order._id }
    });

    if (reusedPayment) {
      return res.status(409).json({
        success: false,
        message: 'This payment reference has already been used.'
      });
    }

    const isSignatureValid = verifyRazorpaySignature(
      razorpayOrderId.trim(),
      razorpayPaymentId.trim(),
      razorpaySignature.trim(),
      keySecret
    );

    if (!isSignatureValid) {
      await Order.findOneAndUpdate(
        {
          _id: order._id,
          paymentStatus: { $ne: 'paid' },
          orderStatus: 'awaiting_payment'
        },
        {
          $set: {
            paymentStatus: 'failed',
            paymentFailureReason: 'Payment signature verification failed.'
          }
        }
      );

      return res.status(400).json({
        success: false,
        message: 'Payment verification failed: invalid signature.'
      });
    }

    // Atomically confirm the order and assign a unique pickup token
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const token = await generateUniquePickupToken();

      try {
        const confirmedOrder = await Order.findOneAndUpdate(
          {
            _id: order._id,
            razorpayOrderId: razorpayOrderId.trim(),
            paymentStatus: { $ne: 'paid' },
            orderStatus: 'awaiting_payment',
            token: null
          },
          {
            $set: {
              paymentStatus: 'paid',
              orderStatus: 'confirmed',
              razorpayPaymentId: razorpayPaymentId.trim(),
              paymentFailureReason: null,
              paidAt: new Date(),
              token
            }
          },
          { new: true }
        );

        if (!confirmedOrder) {
          return res.status(409).json({
            success: false,
            message: 'Payment for this order has already been verified.'
          });
        }

        return res.status(200).json({
          success: true,
          message: 'Payment verified and order confirmed.',
          data: confirmedOrder
        });
      } catch (updateError) {
        // Retry only on rare concurrent token collision
        if (updateError && updateError.code === 11000 && attempt < 2) {
          continue;
        }
        throw updateError;
      }
    }

    return res.status(500).json({
      success: false,
      message: 'Unable to confirm order after payment verification.'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to verify payment.',
      error: error.message
    });
  }
});

// POST - Record failed or cancelled payment attempt without confirming order
router.post('/failure', async (req, res) => {
  try {
    const { orderId, reason, status } = req.body || {};

    if (!orderId || !mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid order ID.'
      });
    }

    const outcome = status === 'cancelled' ? 'cancelled' : 'failed';
    const nextPaymentStatus = outcome === 'cancelled' ? 'pending' : 'failed';
    const defaultReason =
      outcome === 'cancelled'
        ? 'Payment was cancelled before completion.'
        : 'Payment failed at gateway.';

    const sanitizedReason =
      typeof reason === 'string' && reason.trim()
        ? reason.trim().slice(0, 300)
        : defaultReason;

    const updatedOrder = await Order.findOneAndUpdate(
      {
        _id: orderId,
        paymentStatus: { $ne: 'paid' },
        orderStatus: 'awaiting_payment',
        token: null
      },
      {
        $set: {
          paymentStatus: nextPaymentStatus,
          paymentFailureReason: sanitizedReason
        }
      },
      { new: true }
    );

    if (!updatedOrder) {
      const existing = await Order.findById(orderId);
      if (!existing) {
        return res.status(404).json({
          success: false,
          message: 'Order not found.'
        });
      }
      if (existing.paymentStatus === 'paid' || existing.token) {
        return res.status(409).json({
          success: false,
          message: 'Cannot update failure status on an already paid order.'
        });
      }
      return res.status(400).json({
        success: false,
        message: `Order cannot record payment failure in status "${existing.orderStatus}".`
      });
    }

    return res.status(200).json({
      success: true,
      message:
        outcome === 'cancelled'
          ? 'Payment cancellation recorded.'
          : 'Payment failure recorded.',
      data: updatedOrder
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to record payment status.',
      error: error.message
    });
  }
});

module.exports = router;
