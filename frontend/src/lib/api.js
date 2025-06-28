import { axiosInstance } from "./axios";

export async function getUserFriends() {
  const response = await axiosInstance.get("/users/friends");
  return response.data;
}

export async function getRecommendedUsers() {
  const response = await axiosInstance.get("/users");
  return response.data;
}

export async function getOutgoingFriendReq() {
  const response = await axiosInstance.get("/users/outgoing-friend-requests");
  return response.data;
}

export async function getFriendRequests() {
  const response = await axiosInstance.get("/users/friend-requests");
  return response.data;
}

export async function sendFriendRequest(userId) {
  const response = await axiosInstance.post(`/users/friend-request/${userId}`);
  return response.data;
}

export async function acceptFriendRequest(requestId) {
  const response = await axiosInstance.put(
    `/users/friend-request/${requestId}/accept`
  );
  return response.data;
}

export async function getStreamToken() {
  const response = await axiosInstance.get("/chat/token");
  return response.data;
}

export async function getUserByEmail(email) {
  const { data } = await axiosInstance.get(
    `/users/email/${encodeURIComponent(email)}`
  );
  return data;
}

export const SendFriendRequest = async ({ from, toEmail }) => {
  const recipient = await getUserByEmail(toEmail);

  const { data } = await axiosInstance.post(
    `/users/friend-request/${recipient._id}`,
    {}
  );

  return data;
};

export async function getMyProfile() {
  const { data } = await axiosInstance.get("/auth/me");
  return data.user;
}

export async function updateMyProfile(updates) {
  const { data } = await axiosInstance.put("/auth/me", updates);
  return data.user;
}
