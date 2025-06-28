import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { MessageSquareIcon, UsersIcon } from "lucide-react";
import toast from "react-hot-toast";
import useAuthUser from "../hooks/useAuthUser";
import { getUserFriends, SendFriendRequest } from "../lib/api";
import NoFriendsFound from "../components/NoFriendsFound";

const FriendsPage = () => {
  const { authUser } = useAuthUser();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleSendRequest = async () => {
    if (!email.trim()) return toast.error("Please enter an email");

    try {
      await SendFriendRequest({ from: authUser._id, toEmail: email.trim() });
      toast.success("Friend request sent");
      setEmail("");
      fetchFriends();
    } catch (error) {
      toast.error("Failed to send request: " + error.message);
    }
  };

  const fetchFriends = async () => {
    try {
      const res = await getUserFriends();
      setFriends(Array.isArray(res) ? res : []);
    } catch (err) {
      toast.error("Could not load friends");
      console.error("Error fetching friends:", err);
      setFriends([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authUser?._id) fetchFriends();
  }, [authUser]);

  return (
    <div className="p-4 sm:p-6 lg:p-8 min-h-[90vh] bg-base-100">
      <div className="container mx-auto max-w-3xl space-y-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6 flex items-center gap-2">
          Your Friends
        </h1>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Enter friend's email"
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={handleSendRequest} className="btn btn-primary">
            Send Request
          </button>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold mb-3">Recently Added</h2>

          {loading ? (
            <div className="flex justify-center py-12">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          ) : friends.length === 0 ? (
            <NoFriendsFound />
          ) : (
            <div className="grid grid-cols-1 gap-5">
              {friends.map((friend) => (
                <div
                  key={friend._id}
                  className="card bg-base-200 shadow-md hover:shadow-lg transition w-full md:w-[30rem] lg:w-[48rem]"
                >
                  <div className="card-body px-6 py-4 flex flex-row items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="avatar w-14 h-14 rounded-full bg-base-300">
                        <img
                          src={friend.profilePic || "/default-avatar.png"}
                          alt={friend.fullName}
                          className="rounded-full"
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">
                          {friend.fullName || "Unnamed"}
                        </h3>
                        <p className="text-sm text-gray-500">{friend.email}</p>
                      </div>
                    </div>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => navigate(`/chat/${friend._id}`)}
                    >
                      Chat
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default FriendsPage;
