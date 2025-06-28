import React, { useState } from "react";
import { MessageCircleCodeIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "../lib/axios";

const SignUpPage = () => {
  const [SignUpData, setSignUpData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const queryClient = useQueryClient();

  const {
    mutate: signupMutataion,
    isPending,
    error,
  } = useMutation({
    mutationFn: async () => {
      return await axiosInstance.post("/auth/signup", SignUpData);
    },
    onSuccess: (res) => {
      const token = res.data?.token;

      if (token) {
        localStorage.setItem("authToken", token);
        axiosInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${token}`;
      }

      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });

  const handleSignup = (e) => {
    e.preventDefault();
    signupMutataion(SignUpData);
  };

  return (
    <div
      className="h-screen flex items-center justify-center p-4 sm:p-6 ms:p-8"
      data-theme="light"
    >
      <div className="border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden">
        <div className="w-full lg:w-1/2 p-4 sm:p-8 flex flex-col">
          <div className="mb-4 flex items-center justify-start gap-2">
            <MessageCircleCodeIcon className="size-9 text-primary" />
            <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
              YeetChat
            </span>
          </div>

          {error && (
            <div
              className={`alert alert-error p-2.5 mb-2 transition-all duration-300 ${
                error ? "opacity-100" : "opacity-0 invisible"
              }`}
            >
              <span>
                {error?.response?.data?.message || "Placeholder for error"}
              </span>
            </div>
          )}

          <div className="w-full">
            <form onSubmit={handleSignup}>
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-semibold">Create an Account</h2>
                  <p className="text-sm opacity-78">
                    Join YeeChat and start connecting with people online!
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-name">Full Name</span>
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="input input-bordered w-full"
                      value={SignUpData.fullName}
                      onChange={(e) =>
                        setSignUpData({
                          ...SignUpData,
                          fullName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-name">Email</span>
                    </label>
                    <input
                      type="text"
                      placeholder="johndoe@gmail.com"
                      className="input input-bordered w-full"
                      value={SignUpData.email}
                      onChange={(e) =>
                        setSignUpData({ ...SignUpData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-name">Password</span>
                    </label>
                    <input
                      type="password"
                      placeholder="johndoe@123"
                      className="input input-bordered w-full"
                      value={SignUpData.password}
                      onChange={(e) =>
                        setSignUpData({
                          ...SignUpData,
                          password: e.target.value,
                        })
                      }
                      required
                    />
                    <p className="text-xs opacity-70 mt-1">
                      Password must be atleast 6 characters long
                    </p>
                  </div>
                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-2">
                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        required
                      />
                      <span className="text-xs leading-tight">
                        I agree to the
                        <span className="text-primary m-1 hover:underline">
                          terms of service
                        </span>
                        and
                        <span className="text-primary m-1 hover:underline">
                          privacy policy
                        </span>
                      </span>
                    </label>
                  </div>
                </div>

                <button className="btn btn-primary w-full" type="submit">
                  {isPending ? (
                    <>
                      <span className="loading loading-spinner loading-xs"></span>
                      Loading
                    </>
                  ) : (
                    "Create Account"
                  )}
                </button>

                <div className="text-center mt-4">
                  <p className="text-sm">
                    Already have an account?
                    <Link
                      to="/login"
                      className="text-primary m-1 hover:underline"
                    >
                      Sign in
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center">
          <div className="max-w-md p-8">
            <div className="relative aspect-square max-w-sm mx-auto">
              <img
                src="/video-call.svg"
                alt="video-calling"
                className="w-full h-full"
              />
            </div>
            <div className="text-center space-y-3 mt-6">
              <h2 className="text-xl font-semibold">
              Connect globally with your colleagues
              </h2>
              <p className="opacity-70">
                Practice conversions, make friends, and improve your skills
                together
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
