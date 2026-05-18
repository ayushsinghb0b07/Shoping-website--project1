import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { assets } from '../assets/assets'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

const Add = ({token}) => {

const [image1, setImage1] = useState(false)
const [image2, setImage2] = useState(false)
const [image3, setImage3] = useState(false)
const [image4, setImage4] = useState(false)

const [name, setName] = useState("");
const [description, setDescription] = useState("");
const [price, setPrice] = useState("");
const [category, setCategory] = useState("Men");
const [subCategory, setSubCategory] = useState("Topwear");
const [sizes, setSizes] = useState([]);
const [bestseller, setBestseller] = useState(false);

const onSubmitHandler = async (e) => {
  e.preventDefault();

  const authToken = token || localStorage.getItem('token')
  if (!authToken) {
    toast.error('Admin token is missing. Please log in again.')
    return
  }

  try{
    const formData = new FormData()
    formData.append('name', name)
    formData.append('description', description)
    formData.append('price', price)
    formData.append('category', category)
    formData.append('subCategory', subCategory)
    formData.append('sizes', JSON.stringify(sizes))
    formData.append('bestseller', bestseller)
    image1 && formData.append('image1', image1)
    image2 && formData.append('image2', image2)
    image3 && formData.append('image3', image3)
    image4 && formData.append('image4', image4)

    const response = await axios.post(backendUrl + '/api/product/add', formData, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        token: authToken
      }
    })



    if(response.data.success){
      toast.success(response.data.message || 'Product added successfully')
      setName("")
      setDescription("")
      setPrice("")
      setCategory("Men")
      setSubCategory("Topwear")
      setSizes([])
      setBestseller(false)
      setImage1(false)
      setImage2(false)
      setImage3(false)
      setImage4(false)
    } else {
      toast.error(response.data.message || 'Failed to add product')
    }

  }catch(error){
    console.log(error);
    toast.error(error.response?.data?.message || error.message || 'Something went wrong')
  }


}



 


  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col w-full items-start gap-3'> 
      <div>
        <p className = 'mb-2'>
          Upload Image
        </p>
        <div className = 'flex gap-2'>

          <label htmlFor = "image1">
            <img className='w-20' src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} alt="" />
            <input onChange={(e) => setImage1(e.target.files[0])} type="file" id="image1" hidden />
          </label>

           <label htmlFor = "image2">
            <img className='w-20' src={!image2 ? assets.upload_area : URL.createObjectURL(image2)} alt="" />
            <input onChange={(e) => setImage2(e.target.files[0])} type="file" id="image2" hidden />
          </label>

           <label htmlFor = "image3">
            <img className='w-20' src={!image3 ? assets.upload_area : URL.createObjectURL(image3)} alt="" />
            <input onChange={(e) => setImage3(e.target.files[0])} type="file" id="image3" hidden />
          </label>

          <label htmlFor = "image4">
            <img className='w-20' src={!image4 ? assets.upload_area : URL.createObjectURL(image4)} alt="" />
            <input onChange={(e) => setImage4(e.target.files[0])}  type="file" id="image4" hidden />
          </label>

        </div>
      </div>

      <div className = 'w-full'>
        <p className = 'mb-2'>Product Name</p>
        <input onChange={(e) => setName(e.target.value)} value={name} className = 'w-full max-w-[500px] px-3 py-2 ' type="text" placeholder='Type here' required/>
      </div>

      <div className = 'w-full'>
        <p className = 'mb-2'>Product Description</p>
        <textarea onChange={(e) => setDescription(e.target.value)} value={description} className = 'w-full max-w-[500px] px-3 py-2 ' type="text" placeholder='Type Content here' required/>
      </div>  


      <div className = 'w-full flex flex-col sm:flex-row gap-2 sm:gap-8'>    

      <div>
        <p className = 'mb-2'>Product Category</p>
        <select onChange={(e) => setCategory(e.target.value)} value={category} className = 'w-full  px-3 py-2 '>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
        </select>
      </div>

      

      <div>
        <p className = 'mb-2'>Sub Category</p>
        <select onChange={(e) => setSubCategory(e.target.value)} value={subCategory} className = 'w-full  px-3 py-2 '>
          <option value="Topwear">Top Wear</option>
          <option value="Bottomwear">Bottom Wear</option>
          <option value="Winterwear">Winter Wear</option>
        </select>
      </div>

      <div>
        <p className = 'mb-2'>Product Price</p>
        <input onChange={(e) => setPrice(e.target.value)} value={price} className = 'w-full  px-3 py-2 sm:w-[120px]' type="number" placeholder='Enter price' />
      </div>

      </div>

      <div>
        <p>Product Sizes</p>
        <div className = 'flex gap-3 mt-2'>
          <div onClick={()=>setSizes(prev => prev.includes('S') ? prev.filter(item => item !== 'S') : [...prev, 'S'])}>
            <p className = {`${sizes.includes('S') ? 'bg-[#f9c4c4]' : 'bg-slate-200'} px-3 py-1 cursor-pointer`}>S</p>
          </div>
           <div onClick={()=>setSizes(prev => prev.includes('M') ? prev.filter(item => item !== 'M') : [...prev, 'M'])}>
             <p className = {`${sizes.includes('M') ? 'bg-[#F9C4C4]' : 'bg-slate-200'} px-3 py-1 cursor-pointer`}>M</p>
           </div>
           <div onClick={()=>setSizes(prev => prev.includes('L') ? prev.filter(item => item !== 'L') : [...prev, 'L'])}>
             <p className = {`${sizes.includes('L') ? 'bg-[#F9C4C4]' : 'bg-slate-200'} px-3 py-1 cursor-pointer`}>L</p>
           </div>
           <div onClick={()=>setSizes(prev => prev.includes('XL') ? prev.filter(item => item !== 'XL') : [...prev, 'XL'])}>
             <p className = {`${sizes.includes('XL') ? 'bg-[#F9C4C4]' : 'bg-slate-200'} px-3 py-1 cursor-pointer`}>XL</p>
           </div>
            <div onClick={()=>setSizes(prev => prev.includes('XXL') ? prev.filter(item => item !== 'XXL') : [...prev, 'XXL'])}>
             <p className = {`${sizes.includes('XXL') ? 'bg-[#F9C4C4]' : 'bg-slate-200'} px-3 py-1 cursor-pointer`}>XXL</p>
            </div>
        </div>
      </div>
        
        <div className = 'flex gap-2 mt-2 items-center'> 
          <input onChange={(e) => setBestseller(e.target.checked)} checked={bestseller} type = "checkbox" id='bestseller' className='w-auto h-4'/>
          <label className='cursor-pointer whitespace-nowrap' htmlFor="bestseller">Mark as Bestseller</label>
        </div>

        <button type='submit' className='bg-[#FF6B6B] text-white px-5 py-2 rounded-md font-medium hover:bg-[#fe4646] transition-colors duration-200 shadow-sm mt-4'>
          Add Product
        </button>
      
    </form>
  )
}

export default Add
