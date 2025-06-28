import React from "react";
import useAuthUser from "../hooks/useAuthUser";
import { useLocation, Link } from "react-router-dom";
import {
  BellIcon,
  LogOutIcon,
  MessageCircleCodeIcon,
  ShipWheelIcon,
} from "lucide-react";
import ThemeSelector from "./ThemeSelector";
import useLogout from "../hooks/useLogout";
import { useQuery } from "@tanstack/react-query";
import { getFriendRequests } from "../lib/api";
import useStatusStore from "../store/useStatusStore";

const Navbar = () => {
  const { authUser } = useAuthUser();
  const location = useLocation();
  const isChatPage = location.pathname?.startsWith("/chat");

  const { logoutMutation } = useLogout();
const { status } = useStatusStore();

  const { data: friendRequestsData } = useQuery({
    queryKey: ["friendRequests"],
    queryFn: getFriendRequests,
  });

  const incomingCount = friendRequestsData?.incomingRequests?.length || 0;

  return (
    <nav className="bg-base-200 border-b border-base-300 sticky top-0 z-30 h-16 flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-end w-full">
          {isChatPage && (
            <div className="pl-5">
              <Link to="/" className="flex items-center gap-2.5">
                <MessageCircleCodeIcon className="size-9 text-primary" />
                <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary  tracking-wider">
                  YeetChat
                </span>
              </Link>
            </div>
          )}

          <div className="flex items-center gap-3 sm:gap-4 ml-auto">
            <Link to="/notifications" className="relative">
              <button className="btn btn-ghost btn-circle">
                <BellIcon className="h-6 w-6 text-base-content opacity-70" />
                {incomingCount > 0 && (
                  <span className="badge badge-primary badge-sm absolute -top-1 -right-1">
                    {incomingCount}
                  </span>
                )}
              </button>
            </Link>

            <ThemeSelector />

            <Link to="/profile" className="relative">
              <div className="relative w-8 h-8">
                <img
                  src={authUser?.profilePic || "/default-avatar.png"}
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />

                <span
                  className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-base-100 ${
                    {
                      online: "bg-green-500",
                      offline: "bg-gray-400",
                      dnd: "bg-red-500",
                    }[status]
                  }`}
                ></span>
              </div>
            </Link>

            <button
              className="btn btn-ghost btn-circle"
              onClick={() => logoutMutation()}
            >
              <LogOutIcon className="h-6 w-6 text-base-content opacity-70" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
