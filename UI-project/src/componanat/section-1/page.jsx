import React from 'react'
import Left from './Left'
import Rightcon from './Rightcon'

const Page = (props) => {
  return (
    <div className='h-[86vh] w-full flex items-center gap-10 ml-20 mr-20 py-20'>
       <Left/>
      <Rightcon user={props.user} />
      
    </div>
  )
}

export default Page
