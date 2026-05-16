import { Link } from "react-router-dom";

function BlogCard({ item }) {
  return (
    <div className="card">
      <img src={item.image} alt={item.title} />

      <div className="card-content">
        <span>{item.category}</span>

        <h2>{item.title}</h2>

        <p>{item.desc}</p>

        <Link to={`/blog/${item.id}`} className="btn">
          Read More
        </Link>
      </div>
    </div>
  );
}

export default BlogCard;