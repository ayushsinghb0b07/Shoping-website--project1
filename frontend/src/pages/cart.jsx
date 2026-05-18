import { useContext, useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'

const Cart = () => {
  const { cartItems, products, currency, delivery_charge, updateCartQuantity, removeFromCart, clearCart } = useContext(ShopContext)
  const navigate = useNavigate()

  const cartList = useMemo(() => {
    return Object.entries(cartItems).flatMap(([productId, sizes]) => {
      const product = products.find((item) => item._id === productId)
      if (!product) return []

      return Object.entries(sizes).map(([size, quantity]) => ({
        ...product,
        selectedSize: size,
        quantity,
        itemTotal: product.price * quantity
      }))
    })
  }, [cartItems, products])

  const subtotal = useMemo(() => cartList.reduce((sum, item) => sum + item.itemTotal, 0), [cartList])
  const delivery = cartList.length ? delivery_charge : 0
  const total = subtotal + delivery

  return (
    <div className='border-t pt-10 transition-opacity ease-in-out opacity-100'>
      <div className='mb-8'>
        <Title text1='YOUR' text2='CART' />
        <p className='text-gray-500 text-sm'>Review your items, update quantities, and complete your order.</p>
      </div>

      {cartList.length === 0 ? (
        <div className='rounded-[32px] border border-gray-200 bg-gray-50 p-10 text-center'>
          <p className='text-xl font-medium text-gray-800'>Your cart is empty</p>
          <p className='mt-3 text-gray-500'>Add products from our collection to continue shopping.</p>
          <Link to='/collection' className='mt-6 inline-flex rounded-full bg-[#FF6B6B] px-6 py-3 text-white'>Browse collection</Link>
        </div>
      ) : (
        <div className='grid gap-10 lg:grid-cols-[2fr_1fr]'>
          <div className='space-y-6'>
            {cartList.map((item) => (
              <div key={`${item._id}-${item.selectedSize}`} className='flex flex-col gap-4 rounded-3xl border border-gray-200 p-5 sm:flex-row sm:items-center'>
                <img src={item.image?.[0] || ''} alt={item.name} className='h-32 w-full max-w-[160px] rounded-3xl object-cover' />
                <div className='flex-1'>
                  <div className='flex flex-col gap-2 sm:gap-4 sm:flex-row sm:justify-between sm:items-start'>
                    <div>
                      <h2 className='text-lg font-semibold'>{item.name}</h2>
                      <p className='text-sm text-gray-500'>Size: {item.selectedSize}</p>
                    </div>
                    <button onClick={() => removeFromCart(item._id, item.selectedSize)} className='text-sm text-red-600 hover:text-red-800'>Remove</button>
                  </div>

                  <div className='mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                    <div className='inline-flex items-center rounded-full border border-gray-300 bg-white'>
                      <button onClick={() => updateCartQuantity(item._id, item.selectedSize, -1)} className='px-3 py-2 text-gray-700 hover:bg-gray-100'>-</button>
                      <span className='px-4 text-sm'>{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(item._id, item.selectedSize, 1)} className='px-3 py-2 text-gray-700 hover:bg-gray-100'>+</button>
                    </div>
                    <p className='text-sm text-gray-600'>Price: {currency}{item.price}</p>
                    <p className='text-sm font-medium'>Total: {currency}{item.itemTotal}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className='rounded-[32px] border border-gray-200 bg-gray-50 p-6'>
            <h3 className='text-xl font-semibold mb-4'>Order Summary</h3>
            <div className='space-y-3 text-sm text-gray-700'>
              <div className='flex justify-between'>
                <span>Subtotal</span>
                <span>{currency}{subtotal}</span>
              </div>
              <div className='flex justify-between'>
                <span>Delivery Fee</span>
                <span>{currency}{delivery}</span>
              </div>
              <div className='flex justify-between border-t border-gray-200 pt-3 text-base font-semibold'>
                <span>Total</span>
                <span>{currency}{total}</span>
              </div>
            </div>

            <button onClick={() => navigate('/placeorder')} className='mt-8 w-full rounded-full bg-[#FF6B6B] px-6 py-3 text-white hover:bg-[#e55a5a] transition'>Proceed to Checkout</button>
            <button onClick={clearCart} className='mt-3 w-full rounded-full border border-gray-300 bg-white px-6 py-3 text-sm text-gray-700 hover:bg-gray-100'>Clear Cart</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
