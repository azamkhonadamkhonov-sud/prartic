import React,{useState,useEffect} from 'react'
import { url } from '../../comfit/comfit';
import {Button} from "@mui/material";
import axios from "axios";
import UserItem from '../UserItem/UserItem';


export default function Userlist() {
  const [users,setUsers]=useState([])
const [open, setOpen] = useState(false)
const [openE, setOpenE] = useState(false)
const [openI, setOpenI] = useState(false)
  async function getUser() {
    try {
      const {data} = await axios.get(url)
      setUsers(data)
    } catch (error) {
      console.error(error);
    }
  }
  async function delUser(id) {
    try {
     await axios.delete(`${url}/${id}`)
      getUser()
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    getUser();
  }, []);
  return (
    <>
    <Button var>Add +</Button>
    <table className="w-[90%] m-auto mt-8 mb-8 ">
      <thead>
        <tr className="">
          <th>Name</th>
          <th>City</th>
          <th>Status</th>
          <th>Phone</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user)=>(
          <UserItem
          key={user.id}
          delUser={delUser}
          user={user}
          />
        ))}
      </tbody>
    </table>
    </>
  )
}
