import React from 'react'
import {Button} from "@mui/material";

export default function UserItem(props) {
    const {delUser,user}=props
  return (
    <>
      <tr >
            <td>
              <div className="flex items-center gap-4">
                <img className="w-12 rounded-2xl"  src={user.avatar} alt={user.name} />
                <div>
                  <h1 className="text-2xl font-bold">{user.name}</h1>
                  <p className="text-xl">{user.email}</p>
                </div>
              </div>
            </td>
            <td>{user.city}</td>
            <td className={`${user.status?"text-green-500":"text-red-500"} font-bold`}>{user.status?"Active":"Inactive"}</td>
            <td>
              <div className="w-[99%] flex items-center justify-between">
              {user.phone}
              <div className="">
              <Button onClick={()=> delUser(user.id)}>Delete</Button>
              <Button>Edit</Button>
              <Button>Info</Button>
              </div>
              </div>
            </td>
          </tr>
    </>
  )
}
