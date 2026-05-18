import React, { useState, useEffect } from 'react'
import about_img from '../assets/about_img.png'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const [currentState, setCurrentState] = useState('Sign Up')
  const navigate = useNavigate()
  const { isAuthenticated, authLoaded, login } = useAuth()

  useEffect(() => {
    if (authLoaded && isAuthenticated) {
      navigate('/')
    }
  }, [authLoaded, isAuthenticated, navigate])

  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    const formData = new FormData(event.target)
    const email = formData.get('email')
    const password = formData.get('password')
    const name = formData.get('name')

    if (!email || !password) {
      toast.error('Please fill in all required fields')
      return
    }

    try {
      const endpoint = currentState === 'Sign Up' ? '/api/user/register' : '/api/user/login'
      const response = await axios.post(`${backendUrl}${endpoint}`, {
        name,
        email,
        password
      })

      if (!response.data.success) {
        toast.error(response.data.message || 'Unable to authenticate')
        return
      }

      const userData = response.data.user || { name: name || email.split('@')[0], email }
      const userToken = response.data.token
      login(userData, userToken)
      toast.success(currentState === 'Sign Up' ? 'Account created successfully!' : 'Login successful!')
      navigate('/')
    } catch (error) {
      console.error('Login error:', error)
      toast.error('An error occurred. Please try again.')
    }
  }

  return (
    <div className='relative flex flex-col items-center justify-center min-h-screen px-4'>
      <img 
        src={about_img} 
        alt='Background' 
        className='absolute inset-0 w-full h-full object-cover opacity-40'
      />
      <div className='relative z-10'>
        <div className='bg-white rounded-xl shadow-2xl p-6 w-80 transform hover:scale-105 transition-transform duration-300 border border-gray-100'>
          <div className='text-center mb-6'>
            <div className='flex items-center justify-center gap-2 mb-1'>
              <h1 className='text-2xl prata-regular text-gray-800'>{currentState}</h1>
              <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
            </div>
            <p className='text-gray-600 text-xs'>Welcome back! Please enter your details</p>
          </div>
          
          <form onSubmit={onSubmitHandler} className='space-y-3'>
            {currentState === 'Sign Up' && (
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Name</label>
                <input 
                  type='text' 
                  name='name'
                  className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent' 
                  placeholder='Enter your name'
                  required
                />
              </div>
            )}
            
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
              <input 
                type='email' 
                name='email'
                className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent' 
                placeholder='Enter your email'
                required
              />
            </div>
            
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>Password</label>
              <input 
                type='password' 
                name='password'
                className='w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent' 
                placeholder='Enter your password'
                required
              />
            </div>
            
            <div className='flex items-center justify-between text-xs'>
              <label className='flex items-center'>
                <input type='checkbox' className='w-3 h-3 text-blue-600 border-gray-300 rounded focus:ring-blue-500' />
                <span className='ml-1 text-gray-600'>Remember me</span>
              </label>
              <a href='#' className='text-blue-600 hover:text-blue-800'>Forgot password?</a>
            </div>
            
            <button 
              type='submit'
              className='w-full bg-[#FF6B6B] text-white py-2 rounded hover:bg-[#ea5454] transition-colors text-sm font-medium'
            >
              {currentState === 'Sign Up' ? 'Create Account' : 'Sign In'}
            </button>
            
            <div className='text-center text-xs text-gray-600'>
              {currentState === 'Sign Up' ? (
                <p>
                  Already have an account? 
                  <button 
                    type='button' 
                    onClick={() => setCurrentState('Login')}
                    className='text-blue-600 hover:text-blue-800 ml-1 font-medium'
                  >
                    Sign In
                  </button>
                </p>
              ) : (
                <p>
                  Don't have an account? 
                  <button 
                    type='button' 
                    onClick={() => setCurrentState('Sign Up')}
                    className='text-blue-600 hover:text-blue-800 ml-1 font-medium'
                  >
                    Sign Up
                  </button>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
