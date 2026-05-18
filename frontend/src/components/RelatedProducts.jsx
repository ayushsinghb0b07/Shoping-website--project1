import { useContext, useMemo } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'
import Title from './Title'

const RelatedProducts = ({ category, currentProductId }) => {
  const { products } = useContext(ShopContext)
  const relatedProducts = useMemo(() => {
    if (!category) return []
    return products.filter((item) => item.category === category && item._id !== currentProductId).slice(0, 4)
  }, [category, currentProductId, products])

    return (
        <div className='mt-20'>
            <div className='text-center text-3xl py-2'>
                <Title text1={'RELATED'} text2={'PRODUCTS'} />
            </div>
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
                {relatedProducts.map((item, index) => (
                    <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image} />
                ))}
            </div>
        </div>
    )
}

export default RelatedProducts