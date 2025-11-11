import React from 'react'
import { useAuth } from '../context/Authprovider'
import toast from 'react-hot-toast'

function Logout() {
    const[authuser,setAuthuser]=useAuth()
    const handlelogout=()=>{
        try{
          setAuthuser({...authuser,user:null})
          localStorage.removeItem('users')
        toast.success('logout succussfully')
        const modal = document.getElementById('my_modal_3')
if (modal) {
  modal.close()
}

      setTimeout(()=>{
       window.location.reload()  
       
      },1000)

      
        }
        catch(error){
       toast.error(`Error: ${error.message}`)
        setTimeout(() => {
            
        },2000);
        }
    }

  return (
    <div><button className='px-3 py-2 bg-red-500 text-white rounded-md cursor-pointer' onClick={handlelogout}>Logout</button></div>
  )
}

export default Logout

