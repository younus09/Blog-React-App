import React ,{useState}from 'react'
import {Input, Button, Logo, Container} from '../index'
import { useDispatch } from 'react-redux'
import { Link , useNavigate} from 'react-router'
import {useForm} from 'react-hook-form'
import { login as authLogin } from '../../store/authSlice'
import authService from '../../appwrite/auth'




function Login() {
    const [error, setError] = useState("hello")
    const {register, handleSubmit} = useForm()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleLogin = async (data) => {
        setError("")
        try {
            const session = await authService.login(data)
            if  (session) {
                const userData = await dispatch(authLogin(data))
                if (userData){
                    navigate("/allpost")
                }
            }
        } catch (error) {
            setError(error.message)
        }
    } 

  return (
    <div className='flex justify-center bg-amber-600 w-full'>
        <div className='mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`'>
            <div className="mb-2 flex justify-center">
                <span className="inline-block w-full max-w-[100px]">
                    <Logo width="100%"/>
                </span>
            </div>
            <h2 className="text-center text-2xl font-bold leading-tight">Sign into your account.</h2>
            <p className="mt-2 text-center text-base text-black/60">
                Don&apos;t have any account?&nbsp;
                <Link 
                    to="/signup"
                    className="font-medium text-primary transition-all duration-200 hover:underline"
                >
                    Sign Up
                </Link>
            </p>
            {error && <p className='text-red-600 mt-8 text-center'>{error}</p>}
            <form className="mt-8">
                <div className="space-y-5">
                    <Input 
                        label = "Name"
                    />
                    <Input 
                        label = "Password"
                    />
                    <Button
                        type="submit"
                        className="px-8 py-3 bg-blue-600 text-white text-lg rounded-lg w-full shadow-lg hover:bg-blue-700 hover:scale-105 transition"
                    >
                        Signin
                    </Button>
                </div>
            </form>
        </div>

    </div>
  )
}

export default Login