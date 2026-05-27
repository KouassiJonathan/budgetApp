import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { userStore } from '../controllers/userStore'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase-config'

function Deconnect() {
  const remove = userStore(state=>state.removeUser)
  const navigate = useNavigate()
  const disconnect = async () => {
   await signOut(auth)
   remove()
   navigate("/Login")
  }

  return (
    <div className='lg:me-118'>
     <button onClick={disconnect} className='btn lg:text-[15px] text-[13px] text-teal-500' type="button">
     Déconnecter <i className="bi bi-door-closed lg:text-[17px] text-[15px]  w-2  "></i>
     </button>
    </div>
  )
}

export default Deconnect
