import React from 'react'

const NewsLeeterBox = () => {


    const onSubmitHandller = (e) => {
        e.preventDefault();
    }

  return (
    <div className=' text-center'>
          <p className='text-2xl font-medium text-gray-800'>
              Subscribe now & get 20% off
          </p>
          <p className=' text-gray-400 mt-3'>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis, cupiditate.
          </p>
          <form className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3' onSubmit={onSubmitHandller}>
              <input type="email" placeholder='Enter Your Emali' className='w-full sm:flex-1 outline-none' required />
              <button type='submit' className='bg-black cursor-pointer text-white text-xs px-10 py-4'>Subscrib</button>
          </form>
    </div>
  )
}

export default NewsLeeterBox;