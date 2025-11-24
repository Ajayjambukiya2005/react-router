import React from 'react'
import { Link } from 'react-router-dom'

const Student = () => {
  return (
    <div>
      <h1>Student Page</h1>
      <button><Link to={"/"}>Go To Home</Link></button>
    </div>
  )
}

export default Student
