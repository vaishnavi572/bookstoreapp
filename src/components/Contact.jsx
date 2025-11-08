import React from 'react'

function Contact() {
  return (
    <>
        <div className='flex h-screen items-center justify-center '>
        <div id="my_modal_3" className=" p-50 rounded-md ">
          <form >
            
           

            <h3 className="font-bold  dark:text-black text-3xl">Contact Us</h3>

            {/* Name */}
            <div className='mt-4 space-y-2'>
              <span className='font-semibold dark:text-black'> Name</span>
              <br />
              <input
                type='text'
                placeholder='Enter Your Full Name'
                className='w-150 px-20 py-1 border rounded-md outline-none'
                
              />
              
            </div>

            {/* Email */}
            <div className='mt-4 space-y-2'>
              <span className='font-semibold dark:text-black'>Email</span>
              <br />
              <input
                type='text'
                placeholder='Enter Your Email'
                className='w-150 px-20 py-1 border rounded-md outline-none'
                
              />
              
            </div>

            {/* Password */}
            <div className='mt-4 space-y-2'>
              <span className='font-semibold dark:text-black'>Message</span>
              <br />
              <textarea
                
                placeholder='Type Your Message'
                className='w-155 px-20 py-4 border rounded-md outline-none'
                
              />
              
            </div>

            {/* Buttons */}
            <div className='flex justify-around mt-4'>
              <button
                type='submit'
                className='bg-blue-500 text-white rounded-md px-3 py-1 hover:bg-blue-700'
              >
                Submit
              </button>

            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Contact