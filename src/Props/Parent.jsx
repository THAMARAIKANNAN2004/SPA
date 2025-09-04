import React from 'react'
import Child from './Child'
import Demo from "../assets/d.jpeg"
const Parent = () => {
  return (
    <div>


      <h1>Parent Component</h1>

      <Child img={Demo} title="Child 1" price="110" rating="5" para="Lorem ipsum dolor sit amet consectetur, adipisicing elit." />

       <Child title='child 2' img={Demo} price="110" rating="5" para="Lorem ipsum dolor sit amet consectetur, adipisicing elit." />

        <Child img={Demo} title="Child 3" price="110" rating="5" para="Lorem ipsum dolor sit amet consectetur, adipisicing elit." />
      
      
    </div>
  )
}

export default Parent