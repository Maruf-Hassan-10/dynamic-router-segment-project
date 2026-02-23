import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'

const BlogDetail = () => {

  const {id} = useParams()
  // console.log(id)

  const [blog, setBlog] = useState(null)
  // const [loading, setLoading] = useState(false)


  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    .then(response => response.json())
    .then(data => {
      setBlog(data)
    })
  } , [id])

  // console.log(blog)

  if(!blog) return <p className='container mx-auto p-6 text-green-500'>Loading...</p>

  return (
    <div className='container mx-auto p-3 md:p-6'>
      <h1 className='text-3xl font-bold my-8 border-b border-b-blue-500 inline-block'>Blog Detail Page</h1>

      <div className='bg-white shadow-md max-w-screen md:max-w-sm rounded-md border border-gray-200 p-4 md:p-6'>
        <h2 className='text-2xl font-bold mb-4'>{blog?.title}</h2>
        <p className='text-gray-700 text-lg'>{blog?.body}</p>

        <Link to='/'><button className='text-blue-500 hover:text-black hover:underline text-lg mt-6'>← Go Back</button></Link>
      </div>
    </div>
  )
}

export default BlogDetail