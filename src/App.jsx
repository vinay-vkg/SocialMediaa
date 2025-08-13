import Footer from "./components/Footer";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import "./App.css";
import CreatePost from "./components/CreatePost";
import PostLists from "./components/PostList";
import { useState } from "react";
import PostListProvider from "./store/Post_list_Store";

const App = () => {
  const [selectedTab, setSelectedTav] = useState("Home");

  return (
    <>
      <PostListProvider>
        <div className="d-flex">
          <Sidebar selectedTab={selectedTab} setSelectedTav={setSelectedTav} />
          <div className="w-100">
            <Header />
            {selectedTab === "Home" ? <PostLists /> : <CreatePost />}

            <Footer />
          </div>
        </div>
      </PostListProvider>
    </>
  );
};

export default App;
