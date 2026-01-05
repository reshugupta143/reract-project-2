import React from 'react'
import { ArrowUpRight } from "lucide-react"
const Left = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between items-start'>
      <div>
        <h4 className='text-5xl font-bold mt-10'>Prospective <br /> <span className='text-gray-700'>customer</span><br /><span >segmentation</span></h4>
        <p className='mt-5 text-2xl text-gray-600 text-left'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur quisquam magni dolorem fugit hic totam consequuntur perspiciatis minima ad  deleniti aperiam </p>
      </div>
      <div ><ArrowUpRight  size={60}/></div>

    </div>
  )
}

export default Left
