import React from 'react'
import Cards from './Cards'
import {Link} from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

function Course() {
  const[book,setBook]=useState([])
  useEffect(()=>{
    const getBook=async()=>{
      try{
       const res=await axios.get('http://localhost:3300/book')
       console.log(res.data)
       setBook(res.data)
      }
      catch(err){
        console.log(err)
      }
    }
        getBook()
  },[])
  return (
    <>
    <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 dark:bg-slate-900 dark:text-white '>
      <div className='mt-28 items-center justify-center text-center dark:bg-slate-900 dark:text-white'>
        <h1 className='text-2xl font-semibold md:test-4x1  dark:bg-slate-900 dark:text-white'>We're delighted to have you<span className='text-pink-500'> Here :)</span></h1>
        <p className='mt-12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio voluptate porro vero quisquam dolores quo asperiores repellat aut expedita temporibus, omnis natus, magnam tempora quasi. Libero et quidem dolore error!
        Quae necessitatibus ipsum, numquam commodi tenetur omnis iusto unde perferendis aperiam amet? Neque facilis, nam reprehenderit esse eligendi nesciunt inventore ullam obcaecati repellat, cumque, porro temporibus distinctio aperiam quam impedit!</p>
     <Link to="/"><button className='bg-pink-500 mt-6 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300'>Back</button></Link> 
      </div>
      <div className='mt-12 grid grid-cols-1 md:grid-cols-4 gap-8'>
        {
          book.map((item)=>( <Cards key={item.id} item={item}/>))
         
        }
      </div>
    </div>
    </>
  )
}

export default Course