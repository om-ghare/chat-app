import React, { useState } from "react";
import useAuthUser from "../hooks/useAuthUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { MapPin } from "lucide-react";
import { LANGUAGES } from "../constants";
import { LANGUAGE_TO_FLAG } from "../constants";

const languages = [
  "English",
  "Spanish",
  "French",
  "German",
  "Mandarin",
  "Japanese",
  "Korean",
  "Hindi",
  "Russian",
  "Portuguese",
  "Arabic",
  "Italian",
  "Turkish",
  "Dutch",
];

const generateRandomAvatar = () => {
  return `https://api.dicebear.com/7.x/avataaars/png?seed=${Math.floor(
    Math.random() * 1000
  )}`;
};

const ProfilePage = () => {
  const { authUser } = useAuthUser();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    fullName: authUser.fullName || "",
    bio: authUser.bio || "",
    location: authUser.location || "",
    nativeLanguage: authUser.nativeLanguage || "",
    learningLanguage: authUser.learningLanguage || "",
    profilePic: authUser.profilePic || generateRandomAvatar(),
  });

  const { mutate: updateProfile, isPending } = useMutation({
    mutationFn: async (data) => {
      const res = await axiosInstance.put("/auth/me", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success("Profile updated successfully!");
    },
    onError: () => {
      toast.error("Update failed");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg space-y-4 p-6 bg-base-100 border border-base-300 rounded-xl shadow"
      >
        <h2 className="text-3xl tracking-tight font-bold text-center">
          Edit Profile
        </h2>

        <div className="flex flex-col items-center">
          <img
            src={formData.profilePic}
            alt="Profile"
            className="w-24 h-24 rounded-full mb-2"
          />
          <button
            type="button"
            className="btn btn-sm btn-outline"
            onClick={() =>
              setFormData({ ...formData, profilePic: generateRandomAvatar() })
            }
          >
            Generate Random Avatar
          </button>
        </div>

        <input
          className="input input-bordered w-full"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={(e) =>
            setFormData({ ...formData, fullName: e.target.value })
          }
          required
        />

        <textarea
          className="textarea textarea-bordered w-full"
          placeholder="Bio"
          value={formData.bio}
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
        />

        <div className="relative w-full">
          <input
            className="input input-bordered w-full pl-9 text-sm placeholder:text-sm"
            placeholder="your city"
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/70">
            <MapPin className="w-4 h-4" />
          </span>
        </div>

        <select
          className="select select-bordered w-full"
          value={formData.nativeLanguage}
          onChange={(e) =>
            setFormData({ ...formData, nativeLanguage: e.target.value })
          }
        >
          <option disabled value="">
            Select Native Language
          </option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>

        <select
          className="select select-bordered w-full"
          value={formData.learningLanguage}
          onChange={(e) =>
            setFormData({ ...formData, learningLanguage: e.target.value })
          }
        >
          <option disabled value="">
            Select Language to Learn
          </option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={isPending}
        >
          {isPending ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;
