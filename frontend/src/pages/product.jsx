import { useContext, useMemo, useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { assets } from '../assets/assets'
import RelatedProducts from '../components/RelatedProducts'
import { toast } from 'react-toastify'

const Product = () => {
  const { productID } = useParams()
  const { products, currency, addToCart, backendUrl } = useContext(ShopContext)
  const { isAuthenticated } = useAuth()
  const [image, setImage] = useState({})
  const [size, setSize] = useState({})
  const [activeTab, setActiveTab] = useState('description')
  const [fetchedProduct, setFetchedProduct] = useState(null)

  const productFromContext = useMemo(
    () => products.find((item) => item._id === productID),
    [products, productID],
  )

  const productData = productFromContext || fetchedProduct

  useEffect(() => {
    let mounted = true
    if (!productFromContext) {
      ;(async () => {
        try {
          const res = await axios.get(`${backendUrl}/api/product/single/${productID}`)
          if (mounted && res.data.success) setFetchedProduct(res.data.product)
        } catch (err) {
          console.log('Failed to fetch product by id', err)
        }
      })()
    }
    return () => {
      mounted = false
    }
  }, [productID, productFromContext, backendUrl])

  const productImages = productData
    ? Array.isArray(productData.image)
      ? productData.image
      : productData.image
        ? [productData.image]
        : []
    : []
  const selectedImage = productData ? image[productData._id] || productImages[0] || '' : ''
  const selectedSize = productData ? size[productData._id] || productData.sizes?.[0] || '' : ''

  if (!productData) {
    return (
      <div className='border-t pt-10 text-center'>
        <p className='text-xl font-semibold'>Product not found.</p>
        <p className='mt-3 text-gray-500'>Please return to the collection page and choose another product.</p>
        <Link to='/collection' className='mt-6 inline-flex rounded-full bg-[#FF6B6B] px-6 py-3 text-white'>
          Browse collection
        </Link>
      </div>
    )
  }

  return (
    <div className='border-t pt-10 transition-opacity ease-in-out opacity-100'>
      <div className='flex flex-col gap-12 sm:flex-row'>
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {productImages.map((item, index) => (
              <img
                key={index}
                onClick={() => setImage((prev) => ({ ...prev, [productData._id]: item }))}
                src={item}
                className='w-24 sm:mb-3 h-24 object-cover cursor-pointer rounded-xl border'
                alt={`Thumbnail ${index + 1}`}
              />
            ))}
          </div>
          <div className='w-full sm:w-[80%]'>
            <img className='w-full h-auto rounded-[32px] object-cover' src={selectedImage} alt={productData.name} />
          </div>
        </div>

        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            {[...Array(4)].map((_, index) => (
              <img key={index} src={assets.star_icon} alt='Star' className='w-4 h-4' />
            ))}
            <img src={assets.star_dull_icon} alt='Star' className='w-4 h-4' />
            <p className='pl-2'>(122)</p>
          </div>
          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>

          <div className='flex flex-col gap-4 my-8'>
            <p className='font-medium'>Select Size</p>
            <div className='flex flex-wrap gap-2'>
              {productData.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize((prev) => ({ ...prev, [productData._id]: item }))}
                  className={`rounded-full border px-4 py-2 ${item === selectedSize ? 'border-[#FF6B6B] bg-[#FFF0F0]' : 'border-gray-300 bg-gray-100'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              if (!isAuthenticated) {
                toast.error('Please login to your account')
                return
              }
              addToCart(productData._id, selectedSize)
            }}
            className='rounded-full bg-[#FF6B6B] px-8 py-3 text-white hover:bg-[#e55a5a] transition'
          >
            ADD TO CART
          </button>

          <hr className='mt-8 sm:w-4/5' />
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

      <div className='mt-20'>
        <div className='flex flex-col sm:flex-row'>
          <button
            className={`border px-5 py-3 text-sm ${activeTab === 'description' ? 'bg-gray-100' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Description
          </button>
          <button
            className={`border px-5 py-3 text-sm ${activeTab === 'reviews' ? 'bg-gray-100' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews (122)
          </button>
        </div>

        {activeTab === 'description' && (
          <div className='mt-4 flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
            <p className='text-gray-700 font-medium text-base mb-2'>Product Details</p>
            <p>
              {productData.category === 'Men' && productData.subCategory === 'Topwear' &&
                `This premium ${productData.name.toLowerCase()} is crafted from high-quality pure cotton fabric that ensures maximum comfort and breathability. The round neck design provides a classic, versatile look that pairs perfectly with jeans, trousers, or shorts for any casual occasion.`
              }
              {productData.category === 'Women' && productData.subCategory === 'Topwear' &&
                `Elevate your wardrobe with this elegant ${productData.name.toLowerCase()}, made from soft, breathable cotton that drapes beautifully on your figure. The comfortable fit and timeless round neck design make it perfect for everyday wear, whether you're running errands or meeting friends.`
              }
              {productData.category === 'Kids' && productData.subCategory === 'Topwear' &&
                `Designed specifically for active children, this ${productData.name.toLowerCase()} features soft cotton fabric that's gentle on young skin while being durable enough for playtime adventures. The fun, comfortable design keeps kids looking stylish and feeling great all day long.`
              }
              {productData.subCategory === 'Bottomwear' &&
                `These ${productData.name.toLowerCase()} offer the perfect blend of style and comfort. Made from premium fabric with a tapered fit that flatters any body type, they're ideal for both casual and semi-formal occasions. The flat-front design provides a clean, modern look.`
              }
            </p>

            <div>
              <p className='text-gray-700 font-medium mb-2'>Key Features</p>
              <ul className='list-disc list-inside space-y-2'>
                <li>100% pure cotton for ultimate comfort and breathability</li>
                <li>Pre-shrunk fabric to maintain shape after washing</li>
                <li>Reinforced stitching for long-lasting durability</li>
                <li>Easy care - machine washable and quick-drying</li>
                <li>Available in multiple sizes for the perfect fit</li>
              </ul>
            </div>

            <div>
              <p className='text-gray-700 font-medium mb-2'>Care Instructions</p>
              <p>Machine wash cold with like colors. Tumble dry low or hang dry. Iron on low heat if needed. Do not bleach.</p>
            </div>

            <div>
              <p className='text-gray-700 font-medium mb-2'>Size & Fit</p>
              <p>This garment runs true to size. If you're between sizes, we recommend sizing up for a more comfortable fit.</p>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className='mt-4 border px-6 py-6'>
            <div className='flex items-center gap-2 mb-6'>
              <div className='flex items-center gap-1'>
                {[1, 2, 3, 4].map((star) => (
                  <img key={star} src={assets.star_icon} alt='Star' className='w-4 h-4' />
                ))}
                <img src={assets.star_dull_icon} alt='Star' className='w-4 h-4' />
              </div>
              <p className='text-sm text-gray-600'>(4.2 out of 5 stars from 122 reviews)</p>
            </div>

            <div className='space-y-6'>
              {[
                {
                  name: 'Sarah M.',
                  date: '2 weeks ago',
                  rating: 5,
                  note: 'Absolutely love this top! The fabric is so soft and comfortable. Perfect for everyday wear.'
                },
                {
                  name: 'John D.',
                  date: '1 month ago',
                  rating: 4,
                  note: 'Great quality shirt! Feels premium and fits true to size.'
                },
                {
                  name: 'Emma L.',
                  date: '3 weeks ago',
                  rating: 5,
                  note: 'This is my new favorite top! So versatile and comfy.'
                }
              ].map((review, index) => (
                <div key={index} className='border-b pb-4'>
                  <div className='flex items-center gap-2 mb-2'>
                    <div className='flex items-center gap-1'>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <img key={idx} src={assets.star_icon} alt='Star' className='w-3 h-3' />
                      ))}
                      {Array.from({ length: 5 - review.rating }).map((_, idx) => (
                        <img key={idx} src={assets.star_dull_icon} alt='Star' className='w-3 h-3' />
                      ))}
                    </div>
                    <span className='text-sm font-medium'>{review.name}</span>
                    <span className='text-xs text-gray-500'>{review.date}</span>
                  </div>
                  <p className='text-sm text-gray-700 mb-2'>Size: {selectedSize} | Color: As shown</p>
                  <p className='text-sm text-gray-600'>{review.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <RelatedProducts category={productData.category} subCategory={productData.subCategory} currentProductId={productData._id} />
    </div>
  )
}

export default Product
