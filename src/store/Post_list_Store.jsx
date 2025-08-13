/* eslint-disable react/prop-types */
import { createContext, useReducer } from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

const postListReducer = (currPostList, action) => {
  let newPostList = currPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currPostList.filter(
      (post) => post.id !== action.poyload.postId
    );
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...currPostList];
  }
  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, DispatchPostList] = useReducer(
    postListReducer,
    DEFAULT_POST_LIST
  );

  const addPost = (userId, postTitle, postbody, reactions, tags) => {
    DispatchPostList({
      type: "ADD_POST",
      payload: {
        id: Math.floor(Math.random() * 10000),
        title: postTitle,
        body: postbody,
        reactions: reactions,
        userId: userId,
        tags: tags,
      },
    });
    // console.log(`${userId} ${postTitle} ${postbody} ${reactions} ${tags}`);
  };

  const deletePost = (postId) => {
    DispatchPostList({
      type: "DELETE_POST",
      poyload: {
        postId,
      },
    });
  };

  return (
    <PostList.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};

const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "Going to Mumbai",
    body: "Hi Friends, I am going to Mumbai for my vacation. Hope to enjoy a lot. Peace out.",
    reactions: 2,
    userId: "user_9",
    tags: ["vacation", "Mumbai", "Enjoying"],
  },
  {
    id: "2",
    title: "Hiking in the Rockies",
    body: "Just finished an amazing hike in the Rockies. The scenery was stunning!",
    reactions: 4,
    userId: "user_10",
    tags: ["hiking", "Rockies", "nature"],
  },
  {
    id: "3",
    title: "Beach Getaway",
    body: "Spent a fantastic weekend at the beach. The sun was shining!",
    reactions: 5,
    userId: "user_11",
    tags: ["beach", "relaxation", "sun"],
  },
  {
    id: "4",
    title: "Culinary Adventures",
    body: "Tried some amazing street food in Bangkok. Absolutely delicious!",
    reactions: 3,
    userId: "user_12",
    tags: ["food", "Bangkok", "travel"],
  },
  {
    id: "5",
    title: "Road Trip to the Grand Canyon",
    body: "Just returned from a breathtaking road trip to the Grand Canyon. A must-see!",
    reactions: 6,
    userId: "user_13",
    tags: ["road trip", "Grand Canyon", "adventure"],
  },
  {
    id: "6",
    title: "Skiing in Aspen",
    body: "Had an incredible time skiing in Aspen this winter. Can't wait to go back!",
    reactions: 4,
    userId: "user_14",
    tags: ["skiing", "Aspen", "winter"],
  },
  {
    id: "7",
    title: "City Life in New York",
    body: "Just spent a week exploring the vibrant city life in New York. So much to see!",
    reactions: 7,
    userId: "user_15",
    tags: ["New York", "city", "exploration"],
  },
  {
    id: "8",
    title: "Camping Under the Stars",
    body: "Had a wonderful camping trip with friends, sleeping under the stars. Unforgettable!",
    reactions: 5,
    userId: "user_16",
    tags: ["camping", "nature", "friends"],
  },
  {
    id: "9",
    title: "Festival Fun",
    body: "Attended an amazing music festival this summer. The energy was electric!",
    reactions: 8,
    userId: "user_17",
    tags: ["music", "festival", "fun"],
  },
  {
    id: "10",
    title: "Exploring Tokyo",
    body: "Just got back from an unforgettable trip to Tokyo. The culture is fascinating!",
    reactions: 9,
    userId: "user_18",
    tags: ["Tokyo", "culture", "travel"],
  },
];

export default PostListProvider;
