import React from 'react'
import Section1 from './componanat/section-1/Section1'
import Section2 from './componanat/section-2/Section2'
import { Tag } from 'lucide-react'

const App = () => {
  const user=[
    {
      img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      title:'',
      Tag:'Satisfied'
    },
     {
      img:'https://images.unsplash.com/photo-1600275668999-f423597ec2a8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDUzfHx8ZW58MHx8fHx8',
      title:'',
      Tag:'Trusted'
    },
     {
      img:'https://plus.unsplash.com/premium_photo-1661774723035-de53c21c9838?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D',
      title:'',
      Tag:'Engaging'
    },
    {
      img:'https://images.unsplash.com/photo-1573495782715-34f01d853a77?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8',
      title:'',
      Tag:'Reliable'
    }
  ]
  return (
    <div>
    <Section1  user={user}/>
    <Section2/>
    </div>
  )
}

export default App
