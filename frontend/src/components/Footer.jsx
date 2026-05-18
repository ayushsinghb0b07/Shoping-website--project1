import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='bg-slate-100 text-[#FF6B6B] py-16 mt-20'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8'>
          
          {/* About Section */}
          <div>
            <img src={assets.logo} className='mb-5 w-40' alt="Trendora Logo"/>
            <p className='text-black text-sm leading-relaxed'>Your one-stop shop for trendy fashion and lifestyle products. Quality, style, and affordability in every collection.</p>
          </div>

          {/* Company Section */}
          <div>
            <h3 className='text-lg font-semibold mb-4'>COMPANY</h3>
            <ul className='flex flex-col gap-3 text-black text-sm'>
              <li className='hover:text-[#FF6B6B] cursor-pointer transition'>Home</li>
              <li className='hover:text-[#FF6B6B] cursor-pointer transition'>About Us</li>
              <li className='hover:text-[#FF6B6B] cursor-pointer transition'>Delivery</li>
              <li className='hover:text-[#FF6B6B] cursor-pointer transition'>Privacy Policy</li>
            </ul>
          </div>

          {/* Support Section */}
          <div>
            <h3 className='text-lg font-semibold mb-4'>GET HELP</h3>
            <ul className='flex flex-col gap-3 text-black text-sm'>
              <li className='hover:text-[#FF6B6B] cursor-pointer transition'>Contact Us</li>
              <li className='hover:text-[#FF6B6B] cursor-pointer transition'>Track Order</li>
              <li className='hover:text-[#FF6B6B] cursor-pointer transition'>Returns</li>
              <li className='hover:text-[#FF6B6B] cursor-pointer transition'>FAQs</li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className='text-lg font-semibold mb-4'>CONTACT INFO</h3>
            <ul className='flex flex-col gap-3 text-black text-sm'>
              <li>Email: info@trendora.com</li>
              <li>Phone: +91 (555) 123-4567</li>
              <li>Address: 123 Fashion St, Warangal, Telangana 506001</li>
            </ul>
          </div>

        </div>







        {/* Divider */}
        <div className='border-t border-gray-700 my-8'></div>

        <div className='flex justify-center text-black text-sm'>
          <p>&copy; 2026 Trendora. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
