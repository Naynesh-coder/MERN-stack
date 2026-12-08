import React from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'

const App = () => {
  const { register, handleSubmit } = useForm()
  
  const submitHandler = async (data) => {
    // Fix 1: Capitalize FormData
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('email', data.email)

    for(let i=0; i<data.files.length;i++) {
      formData.append("files", data.files[i])
    }
    
    try {
      // Fix 2: Include multipart/form-data header
      await axios.post('http://localhost:3000/user/create', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
    } catch (error) {
      console.error('Error submitting form:', error)
    }
  }
  
  return (
    // Added 'flex' to make justify-center and items-center work properly
    <div className='flex h-screen bg-black text-white justify-center items-center'>   
      {/* Fix 3: Standardized rounded-xl utility classes */}
      <form onSubmit={handleSubmit(submitHandler)} className='flex flex-col border rounded-xl p-4 gap-4'>
        <input {...register('name')} className='border rounded-xl p-2 bg-transparent' type='text' placeholder='Enter your name' />
        <input {...register('email')} className='border rounded-xl p-2 bg-transparent' type='email' placeholder='Enter your email' />
        <input {...register('files')} multiple className='border rounded-xl p-2 cursor-pointer bg-transparent' type='file' />
        <input className='border rounded-xl p-2 cursor-pointer bg-white text-black font-semibold' type='submit' value='Submit' />
      </form>
    </div>
  )
}

export default App