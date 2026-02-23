import { Link } from 'react-router'

const BlogCard = ({blog}) => {
  return (
    <div className='shadow-md bg-white p-5 md:p-8 hover:-translate-y-3 transition-all duration-200 rounded-md border border-gray-200 cursor-pointer'>
      <h2 className='text-xl font-semibold mb-2 text-gray-800'>{blog.title}</h2>
      <p className='text-lg text-gray-600 truncate'>{blog.body}</p>

      <Link className='inline-block p-1 text-blue-500 mt-4 text-lg hover:text-black hover:underline' to={`/blogs/${blog.id}`}>Read More →	</Link>
    </div>
  )
}

export default BlogCard