/* eslint-disable react/prop-types */
import { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { PostList } from "../store/Post_list_Store";
const CardPost = ({ post }) => {
  const { deletePost } = useContext(PostList);
  return (
    <>
      <div className="card post_card" style={{ width: "25rem" }}>
        <div className="card-body">
          <h5 className="card-title">
            {post.title}
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pull bg-danger"
              onClick={() => {
                deletePost(post.id);
              }}
            >
              {<MdDelete />}
              <span className="visually-hidden">unread meassge</span>
            </span>
          </h5>
          <p className="card-text">{post.body}</p>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="badge text-bg-info"
              style={{ margin: "5px 5px 5px 0px", fontSize: "15px" }}
            >
              {tag}
            </span>
          ))}
          <br />
          <a href="#" className="btn btn-primary">
            {post.userId}
          </a>
          <div className="alert alert-primary mt-3" role="alert">
            {`This post been reacted by  ${post.reactions}+ people`}
          </div>
        </div>
      </div>
    </>
  );
};

export default CardPost;
