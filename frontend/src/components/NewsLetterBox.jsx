const NewsLetterBox = () => {
const onSubmitHandler =  (event) => {
  event.preventDefault();
  
}

  return (
    <div className='text-center'>
      <p className='text-2xl font-medium text-gray-800'>Subscribe now and get 10% off on your first order!</p>
      <p className='text-gray-400 mt-3'>Please enter your Email below to subscribe to our newsletter.</p>
      
        <form  className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3' onSubmit={onSubmitHandler}> 
            <input  className='w-full sm:flex-1 outline-none' type="email"  placeholder='Enter your Email ' required/>
            <button type="submit" className='bg-[#FF6B6B]  text-white text-xs py-4 px-10'>SUBSCRIBE</button>
        </form>
    </div>
  )
}

export default NewsLetterBox
