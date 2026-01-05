import React from 'react'
import Nav from './Nav'
import Page from './page'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full'>
      <Nav/>
      <Page user={props.user} />
    </div>
  )
}

export default Section1
