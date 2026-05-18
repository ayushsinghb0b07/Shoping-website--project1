import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext)
  const navigate = useNavigate()

  const displayImage = Array.isArray(image) ? image[0] : image || ''

    const handleClick = () => {
        navigate(`/product/${id}`);
    };

    return (
        <div className='cursor-pointer' onClick={handleClick}>
            <div className='overflow-hidden'>
                <img className='hover:scale-110 transition ease-in-out w-full h-auto' src={displayImage} alt={name} />
            </div>
            <p className='pt-3 pb-1 text-sm'>{name}</p>
            <p className='text-sm font-medium'>{currency}{price}</p>
        </div>
    )
}

export default ProductItem