import React from 'react'
import { ArrowRight } from 'lucide-react'
const Rightcardcontent = (props) => {
  return (
    <div>
      <div className='absolute top-0 left-0  flex flex-col justify-between '>
              <h3 className='m-5 rounded-full bg-white h-8 w-8 flex justify-center mb-40 items-center'>{props.id+1}</h3>
             
              <div>
                   <p className="text-white mb-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur quisquam magni dolorem fugit hic totam consequuntur perspiciatis minima ad  deleniti aperiam </p>
                 <div className='flex justify-between px-2 items-center mb-30 '> <button className='px-7 py-2 bg-blue-500 text-white rounded-full  '>{props.tag}</button>
                  <button className='px-3 py-2 rounded-full bg-blue-500 '><ArrowRight /></button></div>
              </div>
            </div>
    </div>
  )
}

export default Rightcardcontent
