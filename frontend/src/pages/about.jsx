import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import Title from '../components/Title'

const About = () => {
  return (
    <div className='border-t pt-10'>
      <div className='grid gap-10 lg:grid-cols-[1.3fr_1fr] items-center'>
        <div>
          <Title text1='ABOUT' text2='TRENDORA' />
          <p className='mt-6 text-gray-700 leading-8 text-sm sm:text-base'>
            Trendora is a fashion-first ecommerce experience crafted for modern shoppers. We bring together stylish essentials for men, women, and kids with a focus on quality materials, comfortable fits, and everyday versatility.
          </p>
          <p className='mt-4 text-gray-700 leading-8 text-sm sm:text-base'>
            From casual tops and cozy winterwear to curated bottomwear and family-friendly looks, our goal is to make shopping effortless and inspiring.
          </p>

          <div className='mt-8 grid gap-4 sm:grid-cols-2'>
            <div className='rounded-3xl border border-gray-200 p-6 bg-gray-50'>
              <p className='text-xs uppercase tracking-[0.2em] text-gray-500 mb-3'>Our Mission</p>
              <p className='text-sm text-gray-700'>Offer a premium shopping experience with curated collections, friendly service, and thoughtful delivery.</p>
            </div>
            <div className='rounded-3xl border border-gray-200 p-6 bg-gray-50'>
              <p className='text-xs uppercase tracking-[0.2em] text-gray-500 mb-3'>Our Promise</p>
              <p className='text-sm text-gray-700'>Deliver authentic products, easy returns, fast support, and an effortless checkout every time.</p>
            </div>
          </div>

          <div className='mt-8 grid gap-4 sm:grid-cols-3'>
            <div className='rounded-3xl border border-gray-200 p-6 text-center'>
              <p className='text-3xl font-semibold text-[#FF6B6B]'>100%</p>
              <p className='mt-3 text-sm text-gray-600'>Satisfaction guarantee</p>
            </div>
            <div className='rounded-3xl border border-gray-200 p-6 text-center'>
              <p className='text-3xl font-semibold text-[#FF6B6B]'>7 DAYS</p>
              <p className='mt-3 text-sm text-gray-600'>Easy return policy</p>
            </div>
            <div className='rounded-3xl border border-gray-200 p-6 text-center'>
              <p className='text-3xl font-semibold text-[#FF6B6B]'>24/7</p>
              <p className='mt-3 text-sm text-gray-600'>Customer support</p>
            </div>
          </div>

          <Link to='/collection' className='inline-flex items-center rounded-full bg-[#FF6B6B] px-8 py-3 text-white mt-8 text-sm'>
            Browse the collection
          </Link>
        </div>

        <div>
          <img src={assets.about_img} alt='About Trendora' className='w-full rounded-[32px] object-cover shadow-lg max-h-[560px]' />
        </div>
      </div>

      <div className='mt-20 grid gap-6 sm:grid-cols-3'>
        <div className='rounded-3xl border border-gray-200 p-6 text-center'>
          <p className='text-lg font-semibold'>Curated Collections</p>
          <p className='mt-3 text-sm text-gray-600'>Fresh products updated regularly with the latest seasonal styles.</p>
        </div>
        <div className='rounded-3xl border border-gray-200 p-6 text-center'>
          <p className='text-lg font-semibold'>Family Friendly</p>
          <p className='mt-3 text-sm text-gray-600'>Apparel designed for women, men, and kids with easy sizing and everyday comfort.</p>
        </div>
        <div className='rounded-3xl border border-gray-200 p-6 text-center'>
          <p className='text-lg font-semibold'>Responsible Service</p>
          <p className='mt-3 text-sm text-gray-600'>Fast shipping, simple returns, and dedicated support for every order.</p>
        </div>
      </div>
    </div>
  )
}

export default About
