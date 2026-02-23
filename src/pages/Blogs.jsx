import React, { useEffect, useState } from 'react'
import BlogCard from '../components/BlogCard'

const Blogs = () => {

  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => response.json())
    .then(data => {
      setBlogs(data)
      setLoading(false)
    })
  } , [])

  // console.log(blogs);

  return (
    <div className='container mx-auto p-4 md:p-6'>
      <h1 className='mt-2 md:mt-6 text-3xl font-bold text-blue-600 border-l-4 border-l-emerald-500 pl-5'>All Blogs Posts</h1>

      <div className='container mx-auto text-center mb-8 md:mb-10'>
        {
          loading && <p className='text-lg font-semibold text-green-500 '>Loading...</p>
        }
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
        {
          blogs.map((blog) => {
            return(
              <BlogCard key={blog.id} blog={blog}/>
            )
          })
        }
      </div>
    </div>
  )
}

export default Blogs