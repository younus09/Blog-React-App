import React from 'react'
import {useNavigate, Link} from 'react-router'
import {useSelector} from 'react-redux'
import {Container, Logo, LogOutBtn, Button} from '../index'


function Header() {
    const authStatus = useSelector(state => state.auth.status)
    const navigate = useNavigate()
    const navItems =[
        {
            name: "Home",
            slug: "/",
            active : true
        },
        {
            name:"All Post",
            slug:"/allpost",
            active: authStatus
        },
        {
            name: "Add Post",
            slug:"/addpost",
            active : authStatus
        },
        {
            name:"Login",
            slug:"/login",
            active: !authStatus
        },
        {
            name:"Signup",
            slug : "/signup",
            active: !authStatus
        }
    ]

  return (
    <header className='bg-white py-3 shadow'>
        <Container>
            <nav className='flex justify-between'>
                <div>
                    <Link to="/">
                        <Logo />
                    </Link>
                </div>
                <ul className='flex ml-auto justify-evenly' >
                    {navItems.map((item) => (
                        item.active ?
                            <li key={item.name}>
                                <Button onClick={() => navigate(item.slug)}>
                                    {item.name}
                                </Button >
                            </li>
                        : 
                        null
                    ))}
                    {authStatus ? <li><LogOutBtn/></li>: null}
                </ul>
            </nav>
        </Container>
    </header>
  )
}

export default Header