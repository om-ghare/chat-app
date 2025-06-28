import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
  getMyfriends,
  getRecommendedUsers,
  sendFriendRequest,
  acceptFriendRequest,
  getFriendRequests,
  getOutgoingFriendRequests,
  getUserByEmail,
} from "../controllers/user.controller.js";
import { getMe, updateMyProfile } from "../controllers/auth.controller.js";

const router = express.Router();

router.get("/email/:email", getUserByEmail);

router.use(protectRoute);

router.get("/", getRecommendedUsers);
router.get("/friends", getMyfriends);

router.post("/friend-request/:id", sendFriendRequest);
router.put("/friend-request/:id/accept", acceptFriendRequest);

router.get("/friend-requests", getFriendRequests);
router.get("/outgoing-friend-requests", getOutgoingFriendRequests);

router.get("/friends/:id", async (req, res) => {
  const user = await User.findById(req.params.id)
    .select("friends")
    .populate("friends", "fullName profilePic");
  res.json(user.friends);
});

router.get("/me", getMe);
router.put("/me", updateMyProfile);

export default router;
