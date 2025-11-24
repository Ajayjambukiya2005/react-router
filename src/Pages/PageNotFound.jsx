import React from 'react'
import { Link } from 'react-router-dom'
import NotFound from '../assets/NotFound404.png'

const PageNotFound = () => {
  return (
    <div>
        <h1>Page NotFound ...</h1>
      <img src={NotFound} alt="page not found img"  width="100%" height="1080px"/>
      <br /><br />
      <button ><Link to={"/"}>Go To Home</Link></button>
    </div>
  )
}

export default PageNotFound
