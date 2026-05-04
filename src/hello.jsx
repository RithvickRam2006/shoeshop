import React from 'react'
import './hello.css'
import Img from '../src/assets/apple.png'
function hello() {
  return (
    <div>
      <h1>Hello, World!</h1>
      <h2 className="fb">yoo</h2>
      <img src={Img} alt="My Image" height={100} />
    </div>

  )
}

export default hello
