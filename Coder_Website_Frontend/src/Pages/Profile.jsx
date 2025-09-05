import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Profile() {
  const { profileId } = useParams();
  const [profile, setProfile] = useState(null);
  const [counts, setCounts] = useState({ connections: 0, pending: 0 });
  const [loading, setLoading] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState("none"); // ✅ default "none"

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Fetch profile info
        const resProfile = await fetch(`http://localhost:8000/api/user/${profileId}`, {
          credentials: "include",
        });
        const dataProfile = await resProfile.json();
        if (!resProfile.ok) throw new Error(dataProfile.message || "Failed to fetch profile");
        setProfile(dataProfile.data);

        // Fetch counts
        const resCounts = await fetch(`http://localhost:8000/api/connection/counts`, {
          credentials: "include",
        });
        const dataCounts = await resCounts.json();
        if (!resCounts.ok) throw new Error(dataCounts.message || "Failed to fetch counts");

        setCounts({
          connections: dataCounts.data?.connections?.length || 0,
          pending: dataCounts.data?.pending?.length || 0,
        });

        // Fetch connection status
        const resStatus = await fetch(`http://localhost:8000/api/connection/status/${profileId}`, {
          credentials: "include",
        });
        const dataStatus = await resStatus.json();
        if (resStatus.ok) {
          setConnectionStatus(dataStatus.data?.status || "none"); // ✅ fix
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [profileId]);

  // ✅ No more params — use profileId from useParams
  const handleConnect = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/connection/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ receiverId: profileId }),
      });
      const data = await res.json();
      if (res.ok) {
        setConnectionStatus("pending");
        alert("Connection request sent ✅");
      } else {
        alert(data.message || "Failed to send request");
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen text-white bg-black">
        Loading...
      </div>
    );
  if (!profile)
    return (
      <div className="flex items-center justify-center min-h-screen text-white bg-black">
        Profile not found
      </div>
    );

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Cover */}
      <div className="relative">
        <img
          src={profile.coverImage || "https://via.placeholder.com/1200x300"}
          alt="cover"
          className="w-full h-56 object-cover"
        />
        <div className="absolute -bottom-16 left-6">
          <img
            src={profile.avatar || "https://via.placeholder.com/150"}
            alt="avatar"
            className="w-32 h-32 rounded-full border-4 border-black shadow-lg object-cover"
          />
        </div>
      </div>

      {/* Info */}
      <div className="mt-20 px-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{profile.username}</h1>
            {profile.fullName && (
              <p className="text-gray-300 text-sm">@{profile.fullName}</p>
            )}
          </div>

          {/* ✅ Connect Button */}
          {connectionStatus === "none" && (
            <button
              onClick={handleConnect}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white"
            >
              Connect
            </button>
          )}
          {connectionStatus === "pending" && (
            <button className="px-4 py-2 bg-gray-700 rounded-lg text-gray-300 cursor-not-allowed">
              Pending
            </button>
          )}
          {connectionStatus === "connected" && (
            <button className="px-4 py-2 bg-green-600 rounded-lg text-white">
              Connected
            </button>
          )}
        </div>

        {/* ✅ Bio */}
        <p className="text-gray-400 mt-2">
          {profile.bio || "No bio added yet."}
        </p>

        {/* Stats */}
        <div className="flex gap-8 mt-6">
          <div className="text-center">
            <p className="text-xl font-bold">{counts.connections}</p>
            <p className="text-gray-400 text-sm">Connections</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold">{profile.followers?.length || 0}</p>
            <p className="text-gray-400 text-sm">Followers</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold">{profile.following?.length || 0}</p>
            <p className="text-gray-400 text-sm">Following</p>
          </div>
        </div>

        {profile.email && (
          <p className="mt-4 text-gray-500 text-sm">📧 {profile.email}</p>
        )}
      </div>
    </div>
  );
}
