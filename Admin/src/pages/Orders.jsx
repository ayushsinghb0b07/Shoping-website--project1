import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { backendUrl } from '../App'

const statusOptions = ['Processing', 'Shipped', 'Out for delivery', 'Delivered', 'Cancelled']

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState('')

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const authToken = token || localStorage.getItem('token')
      const response = await axios.get(`${backendUrl}/api/order/list`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
          token: authToken
        }
      })

      if (response.data.success) {
        setOrders(response.data.orders || [])
      } else {
        toast.error(response.data.message || 'Unable to load orders')
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || error.message || 'Failed to fetch orders')
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId, status) => {
    try {
      setUpdating(orderId)
      const authToken = token || localStorage.getItem('token')
      const response = await axios.post(
        `${backendUrl}/api/order/update-status`,
        { orderId, status },
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
            token: authToken
          }
        }
      )

      if (response.data.success) {
        setOrders((prevOrders) =>
          prevOrders.map((order) =>
            order.orderId === orderId ? { ...order, status: response.data.order.status } : order
          )
        )
        toast.success('Order status updated')
      } else {
        toast.error(response.data.message || 'Unable to update order status')
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || error.message || 'Failed to update status')
    } finally {
      setUpdating('')
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  return (
    <div className='bg-white rounded-lg shadow-sm p-6 min-h-[calc(100vh-4rem)]'>
      <div className='flex flex-col gap-2 mb-6'>
        <h1 className='text-xl font-semibold text-gray-800'>Order Management</h1>
        <p className='text-sm text-gray-500'>Track orders and update statuses from the admin dashboard.</p>
      </div>

      {loading ? (
        <div className='text-center py-16 text-gray-500'>Loading orders...</div>
      ) : orders.length === 0 ? (
        <div className='text-center py-16 text-gray-500'>No orders have been placed yet.</div>
      ) : (
        <div className='overflow-x-auto'>
          <table className='min-w-full border-collapse'>
            <thead>
              <tr className='bg-gray-100 text-left text-sm text-gray-600'>
                <th className='px-4 py-3'>Order ID</th>
                <th className='px-4 py-3'>Customer</th>
                <th className='px-4 py-3'>Items</th>
                <th className='px-4 py-3'>Total</th>
                <th className='px-4 py-3'>Status</th>
                <th className='px-4 py-3'>Date</th>
                <th className='px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.orderId} className='border-t border-gray-200 hover:bg-gray-50'>
                  <td className='px-4 py-4 text-sm text-gray-700'>{order.orderId}</td>
                  <td className='px-4 py-4 text-sm text-gray-700'>
                    <div className='font-medium'>{order.userName}</div>
                    <div className='text-xs text-gray-500'>{order.userEmail}</div>
                  </td>
                  <td className='px-4 py-4 text-sm text-gray-700'>{order.items?.length || 0}</td>
                  <td className='px-4 py-4 text-sm font-medium text-gray-800'>₹{order.total}</td>
                  <td className='px-4 py-4 text-sm text-gray-700'>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.orderId, e.target.value)}
                      disabled={updating === order.orderId}
                      className='rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700'
                    >
                      {statusOptions.map((statusOption) => (
                        <option key={statusOption} value={statusOption}>
                          {statusOption}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className='px-4 py-4 text-sm text-gray-500'>{new Date(order.createdAt).toLocaleString()}</td>
                  <td className='px-4 py-4 text-sm'>
                    <button
                      onClick={() => fetchOrders()}
                      className='rounded-full bg-[#FF6B6B] px-4 py-2 text-white hover:bg-[#e55a5a] transition'
                    >
                      Refresh
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Orders
