import express from 'express'
import { addOrder, listOrders, listUserOrders, updateOrderStatus } from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
import auth from '../middleware/auth.js'

const orderRouter = express.Router()

orderRouter.post('/add', auth, addOrder)
orderRouter.get('/my-orders', auth, listUserOrders)
orderRouter.get('/list', adminAuth, listOrders)
orderRouter.post('/update-status', adminAuth, updateOrderStatus)

export default orderRouter
