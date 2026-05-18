import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Title from '../components/Title'
import { useAuth } from '../context/AuthContext'

const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'

const Profile = () => {
  const { user, token, isAuthenticated } = useAuth()
  const [ordersCount, setOrdersCount] = useState(0)

  useEffect(() => {
    const fetchOrderCount = async () => {
      if (!isAuthenticated || !token) {
        setOrdersCount(0)
        return
      }

      try {
        const response = await axios.get(`${backendUrl}/api/order/my-orders`, {
          headers: { Authorization: `Bearer ${token}` }
        })

        if (response.data.success) {
          setOrdersCount(Array.isArray(response.data.orders) ? response.data.orders.length : 0)
        } else {
          setOrdersCount(0)
        }
      } catch (error) {
        console.error('Failed to load order count:', error)
        setOrdersCount(0)
      }
    }

    fetchOrderCount()
  }, [isAuthenticated, token])

  if (!isAuthenticated) {
    return (
      <div className='border-t pt-10'>
        <Title text1='PROFILE' text2='REQUIRED' />
        <div className='rounded-[32px] border border-gray-200 bg-gray-50 p-10 text-center'>
          <p className='text-lg font-semibold text-gray-800'>Please log in to view your profile.</p>
          <Link to='/login' className='mt-6 inline-flex items-center rounded-full bg-[#FF6B6B] px-6 py-3 text-white'>Go to Login</Link>
        </div>
      </div>
    )
  }

  return (
    <div className='border-t pt-10'>
      <div className='mb-8'>
        <Title text1='MY' text2='PROFILE' />
        <p className='text-gray-500'>Manage your account and check your order history.</p>
      </div>

      <div className='grid gap-8 lg:grid-cols-[1fr_1fr]'>
        <div className='rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm'>
          <p className='text-sm text-gray-500'>Name</p>
          <p className='mt-2 text-xl font-semibold text-gray-800'>{user?.name || 'N/A'}</p>
          <p className='mt-6 text-sm text-gray-500'>Email</p>
          <p className='mt-2 text-lg text-gray-800'>{user?.email || 'N/A'}</p>
          <div className='mt-8 space-y-3'>
            <div className='rounded-3xl border border-gray-100 bg-gray-50 p-5'>
              <p className='text-sm text-gray-500'>Orders Placed</p>
              <p className='mt-2 text-2xl font-semibold text-gray-800'>{ordersCount}</p>
            </div>
            <Link to='/orders' className='inline-flex items-center rounded-full bg-[#FF6B6B] px-6 py-3 text-white'>View My Orders</Link>
          </div>
        </div>

        <div className='rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm'>
          <p className='text-sm text-gray-500'>Account notes</p>
          <p className='mt-3 text-gray-700 leading-7'>
            Your login state is saved securely in your browser so you stay signed in even after refreshing the page.
          </p>
          <p className='mt-3 text-gray-700 leading-7'>
            If you place an order, it will be saved to your personal order history and only visible to you.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Profile
