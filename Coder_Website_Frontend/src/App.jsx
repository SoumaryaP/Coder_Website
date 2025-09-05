import React from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import Login from './Pages/Login.jsx';
import Feed from './Pages/Feed';
import Messages from './Pages/Messages';
import Profile from './Pages/Profile';
import Discover from './Pages/Discover';
import CreatePost from './Pages/CreatePost';
import Connections from './Pages/Connections';
import ChatBox from './Pages/ChatBox';
import FrontPage from './Pages/FrontPage.jsx';
import SignUp from './Pages/SignUp.jsx';
import { useSelector } from 'react-redux';
import Layout from './Pages/Layout.jsx';
import ProfileSet from "./Pages/ProfileSet.jsx"
// Wrapper for ChatBox to pass both IDs
function ChatBoxWrapper() {
  const { user } = useSelector((state) => state.auth);
  const { userId } = useParams();
  return <ChatBox currentUserId={user?._id} chatUserId={userId} />;
}

function App() {
  const { user } = useSelector((state) => state.auth);

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={!user ? <FrontPage /> : <Layout />}>
        {/* Protected Routes inside Layout */}
        {user && (
          <>
            <Route path="feed" element={<Feed />} />
            <Route path="messages" element={<Messages />} />
            <Route path="messages/:userId" element={<ChatBoxWrapper />} />
            <Route path="profile" element={<Profile />} />
            <Route path="profile/:profileId" element={<Profile />} />
            <Route path="discover" element={<Discover />} />
            <Route path="create-post" element={<CreatePost />} />
            <Route path="connections" element={<Connections />} />
            <Route path="settings" element={<ProfileSet />} />
          </>
        )}
      </Route>

      {/* Always accessible routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
  );
}

export default App;
// filepath: d:\start with puchkii once again\Coders_Website\Coder_Website_Frontend\src\App.jsx