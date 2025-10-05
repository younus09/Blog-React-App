import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import authService from '../../appwrite/auth'
import {login} from '../../store/authSlice'

function AuthLayout({children, authentication = true}) {
    const authStatus = useSelector(state => state.auth.status)
    const dispatch = useDispatch()
    const [loader,setLoader] = useState(true)
    const navigate = useNavigate()
    useEffect(()=>{
        try {
        
            if (!authStatus){
            authService.getCurrentUser()
                .then((data) => {
                if (data) dispatch(login(data))
            })
            .catch((error)=>{
                console.log(error.message);
            })
            }
            
        } catch (error) {
            console.log(error.message);
        }
    },[dispatch])

    useEffect(()=>{
        if (authentication && authStatus !== authentication){
            navigate('/login')
        }else if(!authentication && authStatus !== authentication){
            navigate('/')
        }
        setLoader(false)
    },[loader, navigate,authentication ])
  
    return loader ? <h1>...Loading</h1> : <>{children}</>
}

export default AuthLayout;