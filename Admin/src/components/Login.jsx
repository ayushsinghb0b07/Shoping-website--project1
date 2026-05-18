import axios from 'axios'
import React, { useState } from 'react'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

const Login = ({ setToken }) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            console.log('admin login request', { backendUrl, email, passwordLength: password.length });
            const response = await axios.post(backendUrl + '/api/user/admin-login', {email, password})
            if(response.data.success){
                setToken(response.data.token)
            }else{
                toast.error(response.data.message)
            }

        }catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || error.message)
        }


    }

  return (
    <div className='min-h-screen bg-gray-100 flex items-center justify-center'>
        <div className='bg-white p-8 rounded-lg shadow-md w-full max-w-sm'>
            <h1 className='text-2xl font-semibold text-center mb-6 text-gray-800'>Admin Panel</h1>
            <form onSubmit={onSubmitHandler} className='space-y-4'>
                <div>
                    <p className='block text-sm font-medium text-gray-700 mb-1'>Email Address</p>
                    <input  onChange={(e) => setEmail(e.target.value)} value={email}
                        className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none focus:border-gray-400 transition-all' 
                        type="email" 
                        placeholder='your@email.com' 
                        required 
                    />
                </div>

                <div>
                    <p className='block text-sm font-medium text-gray-700 mb-1'>Password</p>
                    <input  onChange={(e) => setPassword(e.target.value)} value={password}
                        className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none focus:border-gray-400 transition-all' 
                        type="password" 
                        placeholder='Enter your password' 
                        required 
                    />
                </div>
                
                <button 
                    type='submit'
                    className='w-full bg-[#FF6B6B] text-white py-2 rounded-md font-medium hover:bg-[#fe4646] transition-colors duration-200 shadow-sm'
                >
                    Login
                </button>
            </form>
        </div>
    </div>
  )
}

export default Login
