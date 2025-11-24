import React from 'react'
import { Link, useParams } from 'react-router-dom'

const UserDetails = () => {

    const usePareamsData = useParams();
    // console.log(usePareamsData.id)
  return (
    <div>
      <h1>This is UserDetails data Pages</h1>
      <h3>User Id is : {usePareamsData.id} </h3>
      <h4><Link to={"/users"}>Back</Link></h4>
    </div>
  )
}

export default UserDetails
