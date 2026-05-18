import { useState } from 'react'
import { assets } from '../assets/assets'
import Title from '../components/Title'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className='border-t pt-10'>
      <div className='text-center'>
        <Title text1='CONTACT' text2='US' />
        <p className='mt-3 text-gray-500'>Have a question? We are here to help. Send us a message and our support team will get back to you shortly.</p>
      </div>

      <div className='mt-12 grid gap-10 lg:grid-cols-[1fr_1fr]'>
        <div className='rounded-3xl border border-gray-200 bg-white p-8 shadow-sm'>
          <div className='space-y-6'>
            <div>
              <p className='text-lg font-semibold'>Reach out anytime</p>
              <p className='mt-3 text-sm text-gray-600'>Whether you need help with your order or want to ask about our products, send a message and we'll reply quickly.</p>
            </div>

            <img src={assets.contact_img} alt='Contact support' className='w-full rounded-3xl object-cover' />

            <div className='space-y-3 text-sm text-gray-700'>
              <div>
                <p className='font-semibold'>Email</p>
                <p className='text-gray-500'>support@trendora.com</p>
              </div>
              <div>
                <p className='font-semibold'>Phone</p>
                <p className='text-gray-500'>+91 (555) 123-4567</p>
              </div>
              <div>
                <p className='font-semibold'>Address</p>
                <p className='text-gray-500'>123 Fashion St, Warangal, Telangana 506001</p>
              </div>
            </div>

            <div className='rounded-3xl border border-gray-100 bg-gray-50 p-6'>
              <p className='text-sm font-semibold text-gray-800'>Need immediate assistance?</p>
              <p className='mt-2 text-sm text-gray-600'>Call our customer support team 24/7 for order support, returns, or live help.</p>
            </div>
          </div>
        </div>

        <div className='rounded-3xl border border-gray-200 bg-gray-50 p-8'>
          {submitted && (
            <div className='rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 mb-6'>
              Thanks! Your message has been submitted successfully.
            </div>
          )}
          <form className='space-y-5' onSubmit={handleSubmit}>
            <div>
              <label className='text-sm font-medium text-gray-700'>Name</label>
              <input
                className='mt-2 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#FF6B6B]'
                type='text'
                name='name'
                value={formData.name}
                onChange={handleChange}
                required
                placeholder='Your name'
              />
            </div>
            <div>
              <label className='text-sm font-medium text-gray-700'>Email</label>
              <input
                className='mt-2 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#FF6B6B]'
                type='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                required
                placeholder='Your email'
              />
            </div>
            <div>
              <label className='text-sm font-medium text-gray-700'>Subject</label>
              <input
                className='mt-2 w-full rounded-3xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#FF6B6B]'
                type='text'
                name='subject'
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder='Subject'
              />
            </div>
            <div>
              <label className='text-sm font-medium text-gray-700'>Message</label>
              <textarea
                className='mt-2 w-full min-h-[140px] rounded-3xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#FF6B6B] resize-none'
                name='message'
                value={formData.message}
                onChange={handleChange}
                required
                placeholder='Write your message here'
              />
            </div>
            <button type='submit' className='w-full rounded-full bg-[#FF6B6B] px-6 py-3 text-white text-sm'>Send message</button>
          </form>
        </div>
      </div>

      <div className='mt-16 rounded-[32px] bg-[#FF6B6B] px-8 py-12 text-white'>
        <div className='grid gap-8 sm:grid-cols-3'>
          <div>
            <p className='text-lg font-semibold'>Fast Support</p>
            <p className='mt-3 text-sm text-white/85'>We are available 24/7 to answer your questions.</p>
          </div>
          <div>
            <p className='text-lg font-semibold'>Safe Shopping</p>
            <p className='mt-3 text-sm text-white/85'>Your details are protected for every order.</p>
          </div>
          <div>
            <p className='text-lg font-semibold'>Order Tracking</p>
            <p className='mt-3 text-sm text-white/85'>Track your purchases with a secure order history.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
