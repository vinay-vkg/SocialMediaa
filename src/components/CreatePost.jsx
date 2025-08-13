import { useRef, useContext } from "react";
import { PostList } from "../store/Post_list_Store";

const CreatePost = () => {
  // Use useContext to get the addPost function
  const { addPost } = useContext(PostList);

  const userIdElement = useRef();
  const postTitleElement = useRef();
  const postBodyElement = useRef();
  const reactionsElement = useRef();
  const tagsElement = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags = tagsElement.current.value.split(" ");

    // Call addPost with the gathered data
    addPost(userId, postTitle, postBody, reactions, tags);

    // Clear the input fields after submission (optional)
    userIdElement.current.value = "";
    postTitleElement.current.value = "";
    postBodyElement.current.value = "";
    reactionsElement.current.value = "";
    tagsElement.current.value = "";
  };

  return (
    <main className="form-signin create_post">
      <form onSubmit={handleSubmit}>
        <h1 className="h3 mb-3 fw-normal">Please Add a Post</h1>

        <div className="form-floating mt-2">
          <input
            ref={userIdElement}
            type="text"
            className="form-control"
            id="userId"
            placeholder="User ID"
          />
          <label htmlFor="userId">Enter Your User ID</label>
        </div>

        <div className="form-floating mt-2">
          <input
            ref={postTitleElement}
            type="text"
            className="form-control"
            id="title"
            placeholder="Title"
          />
          <label htmlFor="title">Enter Your Title</label>
        </div>

        <div className="form-floating mt-2">
          <textarea
            ref={postBodyElement}
            className="form-control"
            id="body"
            placeholder="Body"
          />
          <label htmlFor="body">Enter Your Body Text</label>
        </div>

        <div className="form-floating mt-2">
          <input
            ref={reactionsElement}
            type="text"
            className="form-control"
            id="reactions"
            placeholder="Reactions"
          />
          <label htmlFor="reactions">Number of Reactions</label>
        </div>

        <div className="form-floating mt-2">
          <input
            ref={tagsElement}
            type="text"
            className="form-control"
            id="tags"
            placeholder="Tags"
          />
          <label htmlFor="tags">Please Enter Tags Separated by Space</label>
        </div>

        <button className="btn btn-primary py-2 mt-2" type="submit">
          Post
        </button>

        <p className="mt-5 mb-3 text-body-secondary">© 2017–2024</p>
      </form>
    </main>
  );
};

export default CreatePost;
