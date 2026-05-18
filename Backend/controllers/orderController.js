import OrderModel from '../models/orderModel.js'
import UserModel from '../models/userModel.js'

const generateOrderId = () => `ORD-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`

const addOrder = async (req, res) => {
  try {
    const {
      shipping,
      paymentMethod,
      notes,
      items,
      subtotal,
      delivery,
      total
    } = req.body

    if (!req.userId || !shipping || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid order payload' })
    }

    const user = await UserModel.findById(req.userId)
    if (!user) {
      return res.status(401).json({ success: false, message: 'Authenticated user not found' })
    }

    const order = new OrderModel({
      orderId: generateOrderId(),
      userId: req.userId,
      userName: user.name,
      userEmail: user.email,
      shipping,
      paymentMethod,
      notes,
      items,
      subtotal: Number(subtotal) || 0,
      delivery: Number(delivery) || 0,
      total: Number(total) || 0
    })

    await order.save()
    res.json({ success: true, message: 'Order recorded successfully', orderId: order.orderId })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, message: error.message })
  }
}

const listOrders = async (req, res) => {
  try {
    const orders = await OrderModel.find({}).sort({ createdAt: -1 })
    res.json({ success: true, orders })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, message: error.message })
  }
}

const listUserOrders = async (req, res) => {
  try {
    const orders = await OrderModel.find({ userId: req.userId }).sort({ createdAt: -1 })
    res.json({ success: true, orders })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, message: error.message })
  }
}

const updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body
    if (!orderId || !status) {
      return res.status(400).json({ success: false, message: 'Missing orderId or status' })
    }

    const updatedOrder = await OrderModel.findOneAndUpdate(
      { orderId },
      { status },
      { new: true }
    )

    if (!updatedOrder) {
      return res.status(404).json({ success: false, message: 'Order not found' })
    }

    res.json({ success: true, order: updatedOrder })
  } catch (error) {
    console.log(error)
    res.status(500).json({ success: false, message: error.message })
  }
}

export { addOrder, listOrders, listUserOrders, updateOrderStatus }
