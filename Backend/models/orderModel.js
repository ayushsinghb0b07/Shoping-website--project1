import mongoose from 'mongoose'

const orderItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  selectedSize: { type: String, required: true },
  quantity: { type: Number, required: true },
  itemTotal: { type: Number, required: true },
  price: { type: Number, required: true },
  image: { type: [String], default: [] },
  category: { type: String },
  subCategory: { type: String }
}, { _id: false })

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  shipping: {
    name: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },
    phone: { type: String, required: true },
    countryCode: { type: String, required: true },
    country: { type: String, required: true }
  },
  paymentMethod: { type: String, required: true },
  notes: { type: String, default: '' },
  items: { type: [orderItemSchema], required: true },
  subtotal: { type: Number, required: true },
  delivery: { type: Number, required: true },
  total: { type: Number, required: true },
  status: { type: String, default: 'Processing' },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true })

const OrderModel = mongoose.models.Order || mongoose.model('Order', orderSchema)
export default OrderModel
