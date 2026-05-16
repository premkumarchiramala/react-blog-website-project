import { useParams } from "react-router-dom";
import blogs from "../data/blogs";

function BlogDetails() {
  const { id } = useParams();

  const blog = blogs.find((item) => item.id === Number(id));

  return (
    <div className="details">
      <img src={blog.image} alt={blog.title} />

      <div className="details-content">
        <h1>{blog.title}</h1>

        <span>{blog.category}</span>

        <p>{blog.content}</p>
      </div>
    </div>
  );
}

export default BlogDetails;