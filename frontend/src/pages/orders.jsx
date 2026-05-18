import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import Title from '../components/Title'
import { useAuth } from '../context/AuthContext'

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'

const Orders = () => {
  const { token, isAuthenticated, authLoaded } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchOrders = async () => {
      if (!isAuthenticated || !token) {
        setOrders([])
        setLoading(false)
        return
      }

      setLoading(true)
      setError(null)

      try {
        const response = await axios.get(`${backendUrl}/api/order/my-orders`, {
          headers: { Authorization: `Bearer ${token}` }
        })

        if (response.data.success) {
          setOrders(response.data.orders || [])
        } else {
          setError(response.data.message || 'Could not load your orders.')
        }
      } catch (fetchError) {
        console.error('Failed to load orders:', fetchError)
        setError('Unable to load orders from the server. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [isAuthenticated, token])

  if (!authLoaded || loading) {
    return (
      <div className='border-t pt-10'>
        <div className='mb-8'>
          <Title text1='YOUR' text2='ORDERS' />
          <p className='text-gray-500'>Loading your order history…</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className='border-t pt-10'>
        <div className='mb-8'>
          <Title text1='YOUR' text2='ORDERS' />
          <p className='text-gray-500'>You must be logged in to view your orders.</p>
        </div>
        <div className='rounded-[32px] border border-gray-200 bg-gray-50 p-10 text-center'>
          <p className='text-xl font-semibold text-gray-800'>Please sign in first.</p>
          <Link to='/login' className='mt-6 inline-flex items-center rounded-full bg-[#FF6B6B] px-6 py-3 text-white'>Login</Link>
        </div>
      </div>
    )
  }

  return (
    <div className='border-t pt-10'>
      <div className='mb-8'>
        <Title text1='YOUR' text2='ORDERS' />
        <p className='text-gray-500'>Review your previous orders and track delivery status.</p>
      </div>

      {error ? (
        <div className='rounded-[32px] border border-gray-200 bg-red-50 p-10 text-center'>
          <p className='text-xl font-semibold text-red-700'>Unable to load orders</p>
          <p className='mt-3 text-gray-500'>{error}</p>
        </div>
      ) : orders.length === 0 ? (
        <div className='rounded-[32px] border border-gray-200 bg-gray-50 p-10 text-center'>
          <p className='text-xl font-semibold text-gray-800'>You have no orders yet.</p>
          <p className='mt-3 text-gray-500'>Once you place an order, it will appear on this page.</p>
          <Link to='/collection' className='inline-flex items-center rounded-full bg-[#FF6B6B] px-6 py-3 text-white mt-6'>
            Shop now
          </Link>
        </div>
      ) : (
        <div className='space-y-8'>
          {orders.map((order) => (
            <div key={order.orderId} className='rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm'>
              <div className='flex flex-col gap-4 sm:flex-row sm:justify-between'>
                <div>
                  <p className='text-sm text-gray-500'>Order ID</p>
                  <p className='text-lg font-semibold'>{order.orderId}</p>
                </div>
                <div>
                  <p className='text-sm text-gray-500'>Placed on</p>
                  <p className='text-lg font-semibold'>{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className='text-sm text-gray-500'>Status</p>
                  <p className='text-lg font-semibold text-[#FF6B6B]'>{order.status}</p>
                  <button
                    onClick={() => window.open(`https://www.google.com/search?q=${order.orderId}+tracking`, '_blank')}
                    className='mt-3 inline-flex items-center rounded-full bg-[#FF6B6B] px-4 py-2 text-white text-sm hover:bg-[#FF5252] transition-colors'
                  >
                    Track Order
                  </button>
                </div>
              </div>

              <div className='mt-8 grid gap-6 md:grid-cols-2'>
                <div>
                  <p className='text-sm font-medium text-gray-800'>Shipping Address</p>
                  <p className='mt-3 text-sm text-gray-600 leading-7'>{order.shipping.name}</p>
                  <p className='text-sm text-gray-600'>{order.shipping.address}</p>
                  <p className='text-sm text-gray-600'>{order.shipping.city}, {order.shipping.state}, {order.shipping.postalCode}</p>
                  <p className='text-sm text-gray-600'>{order.shipping.phone}</p>
                </div>
                <div>
                  <p className='text-sm font-medium text-gray-800'>Payment</p>
                  <p className='mt-3 text-sm text-gray-600'>
                    {order.paymentMethod === 'razorpay' ? 'Razorpay' :
                     order.paymentMethod === 'stripe' ? 'Stripe' :
                     'Pay On Delivery'}
                  </p>
                  <p className='text-sm text-gray-600'>Total paid: ₹{order.total}</p>
                </div>
              </div>

              <div className='mt-8'>
                <p className='text-sm font-medium text-gray-800'>Items in this order</p>
                <div className='mt-4 space-y-4'>
                  {order.items.map((item) => (
                    <div key={`${item.productId}-${item.selectedSize}`} className='flex flex-col gap-4 border-b border-gray-100 pb-4 sm:flex-row sm:items-center sm:justify-between'>
                      <div className='flex items-start gap-4'>
                        <img src={item.image[0]} alt={item.name} className='h-24 w-24 rounded-xl object-cover' />
                        <div>
                          <p className='font-semibold'>{item.name}</p>
                          <p className='text-sm text-gray-500'>Size: {item.selectedSize}</p>
                          <p className='text-sm text-gray-500'>Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <div className='text-right'>
                        <p className='font-semibold'>₹{item.itemTotal}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Orders
