import React from 'react'
import { Link } from 'react-router-dom'

const Users = () => {
    const usersData = [
        {id:1 , name: "AJAY"},
        {id:2 , name: "SHUBHAM"},
        {id:3 , name: "RAJU"},
        {id:4 , name: "MEET"},
        {id:5 , name: "SANJAY"},
    ]
  return (
    <div>
      <h1>This is Users data Pages...</h1>
      {
        usersData.map((data) =>(
            <div key={data.id}>
                <h1> <Link to={"/Users/" +  data.id }>{data.name}</Link> </h1>
            </div>
        ) )
      }
    </div>
  )
}

export default Users
