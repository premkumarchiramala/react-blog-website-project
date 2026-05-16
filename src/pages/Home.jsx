import { useState } from "react";
import blogs from "../data/blogs";
import Hero from "../components/Hero";
import Search from "../components/Search";
import BlogCard from "../components/BlogCard";

function Home() {
  const [search, setSearch] = useState("");

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Hero />

      <Search search={search} setSearch={setSearch} />

      <div className="blog-grid">
        {filteredBlogs.map((item) => (
          <BlogCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}

export default Home;