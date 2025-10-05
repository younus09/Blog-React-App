import React, { use } from 'react'
import { PostCard } from '../components'
import { useState, useEffect } from 'react'
import appwriteService from '../appwrite/config'
import { useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import {addAllPost} from '../store/postSlice'

function AllPosts() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  const posts = useSelector(state => state.post.posts)
  useEffect(()=>{
    appwriteService.listPosts()
      .then((cposts)=> {
        dispatch(addAllPost(cposts.documents))
        

      })
  },[dispatch])
  console.log(posts);


  return posts.length > 0 ?  (
    <div className="min-h-screen bg-gray-200 px-6 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {posts.map((post) => (
          <PostCard key={post.$id} post={post} onClick={() => navigate(`/post/${post.$id}`)}/>
        ))}
      </div>
    </div>
  )
  : <div className="min-h-screen flex items-center justify-center bg-gray-200">
    <p className="text-gray-600 text-lg">No posts available</p>
  </div>
}

export default AllPosts