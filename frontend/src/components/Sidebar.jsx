import React, { useState } from "react";
import useAuthUser from "../hooks/useAuthUser";
import { Link, useLocation } from "react-router-dom";
import {
  BellIcon,
  HomeIcon,
  MessageCircleCodeIcon,
  UserCircleIcon,
  UsersIcon,
} from "lucide-react";
import useStatusStore from "../store/useStatusStore";

const Sidebar = () => {
  const { authUser } = useAuthUser();
  const location = useLocation();
  const currentPath = location.pathname;

  const { status, setStatus } = useStatusStore();

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const statusOptions = {
    online: "bg-green-500",
    offline: "bg-gray-400",
    dnd: "bg-red-500",
  };

  return (
    <aside className="w-64 bg-base-200 border-r border-base-300 hidden lg:flex flex-col h-screen sticky top-0">
      <div className="p-5 border-b border-base-300">
        <Link to="/" className="flex items-center gap-2.5">
          <MessageCircleCodeIcon className="size-9 text-primary" />
          <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
            YeetChat
          </span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        <Link
          to="/"
          className={`btn btn-ghost rounded-full justify-start w-full gap-3 px-3 normal-case ${
            currentPath === "/" ? "btn-active" : ""
          }`}
        >
          <HomeIcon className="size-5 text-base-content backdrop-opacity-70" />
          <span>Home</span>
        </Link>

        <Link
          to="/friends"
          className={`btn btn-ghost rounded-full justify-start w-full gap-3 px-3 normal-case ${
            currentPath === "/friends" ? "btn-active" : ""
          }`}
        >
          <UsersIcon className="size-5 text-base-content backdrop-opacity-70" />
          <span>Friends</span>
        </Link>

        <Link
          to="/notifications"
          className={`btn btn-ghost rounded-full justify-start w-full gap-3 px-3 normal-case ${
            currentPath === "/notifications" ? "btn-active" : ""
          }`}
        >
          <BellIcon className="size-5 text-base-content backdrop-opacity-70" />
          <span>Notifications</span>
        </Link>

        <Link
          to="/profile"
          className={`btn btn-ghost rounded-full justify-start w-full gap-3 px-3 normal-case ${
            currentPath === "/profile" ? "btn-active" : ""
          }`}
        >
          <UserCircleIcon className="size-5 text-base-content backdrop-opacity-70" />
          <span>Profile</span>
        </Link>
      </nav>

      <div className="p-4 border-t border-base-300 mt-auto">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src={authUser?.profilePic} alt="User Avatar" />
            </div>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm">{authUser?.fullName}</p>

            <div className="relative text-xs ml-auto">
              <button
                className="flex items-center gap-2 px-3 py-1 bg-base-100 border border-base-300 rounded-md hover:bg-base-200 transition"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                <span
                  className={`size-2 rounded-full ${statusOptions[status]}`}
                />
                <span className="capitalize">
                  {status === "dnd" ? "Do Not Disturb" : status}
                </span>
                <svg
                  className="w-3 h-3"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M5.25 7.5l4.5 4.5 4.5-4.5" />
                </svg>
              </button>
              {dropdownOpen && (
                <ul className="absolute right-0 rounded-lg bottom-full mb-1 w-40 bg-base-100 border border-base-300 shadow-md z-50">
                  {["online", "offline", "dnd"].map((option) => (
                    <li
                      key={option}
                      onClick={() => {
                        setStatus(option);
                        setDropdownOpen(false);
                      }}
                      className="px-4 py-2 hover:bg-base-200 cursor-pointer capitalize"
                    >
                      {option === "dnd" ? "Do Not Disturb" : option}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
