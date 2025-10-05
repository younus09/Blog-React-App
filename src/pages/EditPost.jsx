import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { PostForm } from '../components'
import { useSelector } from 'react-redux'
import appwriteService from '../appwrite/config'




function EditPost() {
    const [post,setPost] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()
    useEffect(()=>{
        if (slug){
        appwriteService.getPost(slug)
          .then((post) => {
            if (post){
              setPost(post)
            }
          })
      }else{
        navigate('/')
      }
    },[slug,navigate])

  return post ? (
    <div>
        <PostForm post= {post} /> 
    </div>
  ) : <p>nothing to show</p>
}

export default EditPost