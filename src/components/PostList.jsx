import { useContext } from "react";
import CardPost from "./CardPost";
import { PostList as PostListDate } from "../store/Post_list_Store";
function PostList() {
  const { postList } = useContext(PostListDate);

  return (
    <>
      {postList.map((post) => (
        <CardPost key={post.id} post={post} />
      ))}
    </>
  );
}

export default PostList;
