import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import toast from 'react-hot-toast'

function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm()

  
    const onSubmit = async(data) => {
    const userinfo={
      email:data.email,
      password:data.password,
    }
    await axios.post('http://localhost:3300/user/login',userinfo)
    .then((res)=>{
    console.log(res.data)
    if(res.data){
      toast.success('loggedin Successfully');
       document.getElementById('my_modal_3').close();
      setTimeout(()=>{
        window.location.reload()
        localStorage.setItem('users',JSON.stringify(res.data.user))
          
      },1000)
      
      
    }
    
    })
  .catch((err)=>{
   if(err.response){
    console.log(err)
    toast.error("error:"+err.response.data.message);
    setTimeout(() => {
      
    }, 2000);
   }

  })
    
  }
  

  return (
    <div className='dark:bg-slate-900 dark:text-white'>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box">
          <form onSubmit={handleSubmit(onSubmit)}>
           <button
  type="button"
  onClick={() => {
    document.getElementById('my_modal_3').close(); // closes the dialog
    window.location.href = '/'; // navigates to home
  }}
  className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 dark:bg-slate-900 dark:text-white"
>
  ✕
</button>


            <h3 className="font-bold text-lg mb-4 dark:bg-slate-900 dark:text-white">Login</h3>

            <div className='space-y-2'>
              <label>Email</label><br />
              <input
                type='text'
                placeholder='Enter Your Email'
                className='w-80 px-3 py-1 border rounded-md outline-none'
                {...register("email", { required: true })}
              />
              {errors.email && <p className='text-red-500 text-sm'>Email is required</p>}
            </div>

            <div className='mt-4 space-y-2'>
              <label>Password</label><br />
              <input
                type='password'
                placeholder='Enter Your Password'
                className='w-80 px-3 py-1 border rounded-md outline-none'
                {...register("password", { required: true })}
              />
              {errors.password && <p className='text-red-500 text-sm'>Password is required</p>}
            </div>

            <div className='flex justify-around mt-4'>
              <button type='submit' className='bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700'>
                Login
              </button>
              <p>Not registered? <Link to='/signup' className='underline text-blue-500 cursor-pointer'>Signup</Link></p>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  )
}

export default Login
