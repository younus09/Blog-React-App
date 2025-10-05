import React from 'react'
import {Button} from '../index'
import { useDispatch } from 'react-redux'
import {logout} from '../../store/authSlice'
import authService from '../../appwrite/auth'
import { useNavigate } from 'react-router'

function LogOutBtn() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const handleLogout = () => {
        authService.logout()
            .then(()=>{
                dispatch(logout())
                alert("Log Out Successfull!.")
                navigate("/")
            })
            .catch((error)=>{
                console.log("error ocurred" , error);
            })
       
    }

    return (
        <div>
            <Button onClick={handleLogout}>
                Logout
            </Button>
        </div>
    )
}

export default LogOutBtn