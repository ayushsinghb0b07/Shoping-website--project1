import { useContext,useEffect, useMemo, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext)
  const [showFilter, setShowFilter] = useState(false)
  const [categoryFilter, setCategoryFilter] = useState([])
  const [subCategory, setSubCategory] = useState([])
  const [sortOption, setSortOption] = useState('relevant')


  const toggleCategory = (e) => {
    const value = e.target.value
    setCategoryFilter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    )
  }

  const toggleSubCategory = (e) => {
    const value = e.target.value
    setSubCategory((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    )
  }

  const filteredProducts = useMemo(() => {
    let productsCopy = products ? [...products] : []

    if (showSearch && search) {
      productsCopy = productsCopy.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (categoryFilter.length > 0) {
      productsCopy = productsCopy.filter((item) => categoryFilter.includes(item.category))
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) => subCategory.includes(item.subCategory))
    }

    if (sortOption === 'low-high') {
      productsCopy.sort((a, b) => a.price - b.price)
    } else if (sortOption === 'high-low') {
      productsCopy.sort((a, b) => b.price - a.price)
    }

    return productsCopy
  }, [products, categoryFilter, subCategory, sortOption, search, showSearch])
       
       
  

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'> 

    {/* filter */}

    <div className='min-w-60'>
      <p onClick={()=>setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
        <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt=""/>
      </p> 

      {/* category */}
      <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}> 

        <p className='mb-3 text-sm font-medium  '>CATEGORIES</p>
        <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
       
        <p className='flex gap-2 '>
          <input className='w-3' type="checkbox" value={'Men'}  onChange={toggleCategory}/>Men

        </p>

        <p className='flex gap-2 '>
         <input className='w-3' type="checkbox" value={'Women'} onChange={toggleCategory}/>Women

       </p>

              <p className='flex gap-2 '>
         <input className='w-3' type="checkbox" value={'Kids'} onChange={toggleCategory}/>Kids
       </p>       

          
        </div>

      </div>

    {/* Subcategory */}

      <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} 
sm:block`}> 


        <p className='mb-3 text-sm font-medium  '>TYPE</p>
        <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
       
        <p className='flex gap-2 '>
          <input className='w-3' type="checkbox" value={'Topwear'} onChange={toggleSubCategory}/>Topwear


        </p>


        <p className='flex gap-2 '>
         <input className='w-3' type="checkbox" value={'Bottomwear'} onChange={toggleSubCategory}/>Bottomwear


       </p>


              <p className='flex gap-2 '>
         <input className='w-3' type="checkbox" value={'Winterwear'} onChange={toggleSubCategory}/>Winterwear
       </p>       


          
        </div>


      </div>



    



    </div>

    {/* right */}

    <div className='flex-1 '>

        <div className='flex justify-between text-base sm:text-2xl mb-4'>

          <Title text1={'ALL'} text2={'COLLECTION'} />

          {/* product sort */}

          <select value={sortOption} onChange={(e) => setSortOption(e.target.value)} className='border-2 border-gray-300 text-sm px-2 '>
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>

        </div>

        {/* map product */}

        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'> 

          {
            filteredProducts.map((item, index)=>(
              <ProductItem key={index} name={item.name}  id={item._id} price={item.price} image={item.image}/>

            ))
          }
        </div>

    </div>
      
    </div>
  )
}

export default Collection
