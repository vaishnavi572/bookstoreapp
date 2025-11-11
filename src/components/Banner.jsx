import React from 'react'
import book1 from '../assets/book1.png'

export default function Banner() {
  return (
    <>
    <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row dark:bg-slate-900 dark:text-white'>
            <div className='order-2 md:order-1 w-full md:w-1/2 mt-12 md:mt-32 dark:bg-slate-900 dark:text-white'>
            <div className='space-y-12 dark:bg-slate-900 dark:text-white'>
            <h1 className='text-4xl font-bold'>Hello,Welcome here to learn 
           <br></br> something <span className='text-pink-500'>new everyday!!!</span></h1>
           <p className='text-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias ullam repellat velit dolorum numquam fuga voluptas, consequuntur nam perspiciatis id vel. Id, excepturi nihil! Exercitationem, itaque ipsam? Nemo, aspernatur error!
           Pariatur lectm, obcaecati placeat, libero maxime, ad excepturi facere?</p>
           <div className='w-80'>
           <label className="input validator border">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <rect width="60" height="16" x="6" y="4" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </g>
  </svg>
  <input type="email" placeholder="Enter valid email address" required />
</label>
</div>
</div>
 <button className="bg-pink-500 mt-6 text-white font-semibold px-4 py-2 rounded-lg hover:bg-pink-600 transition-all">
  Get Started
</button>
  </div>
        <div className='order-1 w-full md:w-1/2'>
        <img src={book1} className='w-92 h-92' alt='books'></img>
        </div>
    </div>
    </>
  )
}
