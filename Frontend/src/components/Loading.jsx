import React from 'react'
import { MoonLoader } from 'react-spinners'

const Loading = () => {
  return (
    <div className='w-full h-screen flex justify-center items-center'>
      <MoonLoader color="#fc7b34" />
    </div>
  )
}

export default Loading
