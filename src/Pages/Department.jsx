import React from 'react'
import { Link } from 'react-router-dom'

const Department = () => {
  return (
    <div>
      <h1>Department page</h1>
      <button><Link to={"/"}>Go To Home</Link></button>
    </div>
  )
}

export default Department
