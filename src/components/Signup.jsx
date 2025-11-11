import React from 'react'
import { Link, replace, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import toast from 'react-hot-toast'

function Signup() {
  const location=useLocation()
  const navigate=useNavigate()
  const from=location.state?.from?.pathname||'/'
  const { register, handleSubmit, formState: { errors } } = useForm()
  
  const onSubmit = async(data) => {
    const userinfo={
      fullName:data.fullName,
      email:data.email,
      password:data.password,
    }
    await axios.post('http://localhost:3300/user/signup',userinfo)
    .then((res)=>{
    console.log(res.data)
    if(res.data){
      toast.success('signup succussfully');
      navigate(from,{replace:true})
      
    }
    localStorage.setItem('users',JSON.stringify(res.data.user))
    })
  .catch((err)=>{
   if(err.response){
    console.log(err)
    toast.error('error:user already exist');
   }

  })
    
  }

  return (
    <>
      <div className='flex h-screen items-center justify-center border[2px] shadow-md'>
        <div id="my_modal_3" className="border[2px] shadow-md p-5 rounded-md relative">
          <form onSubmit={handleSubmit(onSubmit)}>
            
            {/* Close Button */}
            <Link to="/">
              <button
                type="button"
                className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 dark:bg-slate-900 dark:text-white"
              >
                ✕
              </button>
            </Link>

            <h3 className="font-bold text-lg dark:bg-slate-900 dark:text-white">Signup</h3>

            {/* Name */}
            <div className='mt-4 space-y-2'>
              <span className='dark:bg-slate-900 dark:text-white'>First Name</span>
              <br />
              <input
                type='text'
                placeholder='Enter Your Full Name'
                className='w-80 px-3 py-1 border rounded-md outline-none'
                {...register("fullName", { required: true })}
              />
              {errors.fullName && <p className='text-red-500 text-sm'>Name is required</p>}
            </div>

            {/* Email */}
            <div className='mt-4 space-y-2'>
              <span className='dark:bg-slate-900 dark:text-white'>Email</span>
              <br />
              <input
                type='text'
                placeholder='Enter Your Email'
                className='w-80 px-3 py-1 border rounded-md outline-none'
                {...register("email", { required: true })}
              />
              {errors.email && <p className='text-red-500 text-sm'>Email is required</p>}
            </div>

            {/* Password */}
            <div className='mt-4 space-y-2'>
              <span className='dark:bg-slate-900 dark:text-white'>Password</span>
              <br />
              <input
                type='password'
                placeholder='Enter Your Password'
                className='w-80 px-3 py-1 border rounded-md outline-none'
                {...register("password", { required: true })}
              />
              {errors.password && <p className='text-red-500 text-sm'>Password is required</p>}
            </div>

            {/* Buttons */}
            <div className='flex justify-around mt-4'>
              <button
                type='submit'
                className='bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700'
              >
                Signup
              </button>

              <p className='dark:bg-slate-900 dark:text-white'>
                Have an account?{" "}
                <Link to='/'>
                  <button type="button" className='underline text-blue-500 cursor-pointer'>
                    Login
                  </button>
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Signup
