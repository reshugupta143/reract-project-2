import React from 'react'
import Rightcard from './Rightcard'


const Rightcon = (props) => {
  return (
    <div id='Right' className="h-full w-2/3 py-10 px-10 flex gap-10 items-center flex-nowrap overflow-x-auto justify-start">
      {props.user.map((elem,idx)=>{
        return <Rightcard key={idx} id={idx} img={elem.img} tag={elem.Tag} />
      })}
    </div>
  )
} 

export default Rightcon
