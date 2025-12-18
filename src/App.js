import React, {useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("")  ;
  const [description, setDescription] = useState("");
  const [posts, setPosts] = useState([]);

  const isFormValid = title.trim() !== "" && description.trim() !== "";

  const handleCreate = () => {
    if(!isFormValid) return;
    const newPost = { 
      id: Date.now(),
      title: title.trim(), 
      description: description.trim() 
    };
    setPosts([...posts, newPost]);
    setTitle("");
    setDescription("");
  };
  const handleDelete = (id) => {
    setPosts(posts.filter(post => post.id !== id));
  };
   
  return (
    <div className="Container">
      <h1>Blog Post Creator</h1>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Description"
        value={description}
        maxLength={200}
        onChange={(e) => setDescription(e.target.value)}>
      </textarea>

      <small>
        {description.length}/200 characters
      </small>

      <button
        onClick={handleCreate}
        disabled={!isFormValid}
      >
        Create Post
      </button>

     {posts.length === 0 ? (
       <p className="empty-text">No blog posts yet. Create one!</p>
     ) : (
      <div className="grid">
        {posts.map((post) => (
          <div className="post-box" key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.description}</p>
          <button onClick={() => handleDelete(post.id)}>
            Delete
            </button>
        
      </div>
        ))}
      </div>
     )}
    </div>
  );
}

export default App;   

  