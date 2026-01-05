import React from 'react'
import { ArrowRight } from 'lucide-react'
import Rightcardcontent from './Rightcardcontent'

const Rightcard = (props) => {
  return (
    <div className='h-[60vh] w-60 bg-yellow-300 rounded-3xl overflow-hidden relative shrink-0'>
      <img className='w-full h-full object-cover ' src={props.img} alt="" />
      <Rightcardcontent id={props.id} tag={props.tag}/>
    </div>
  )
}

export default Rightcard
