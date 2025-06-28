import { StreamChat } from "stream-chat";
import "dotenv/config";

const apiKey = process.env.STEAM_API_KEY;
const apiSecret = process.env.STEAM_API_SECRET;

if (!apiKey || !apiSecret) {
  console.log("Stream API components are missing");
}

const streamClient = StreamChat.getInstance(apiKey, apiSecret);

export const upsertStreamUser = async (userData) => {
  try {
    await streamClient.upsertUsers([userData]);
  } catch (error) {
    console.error("Error upsearting Stream user: ", error);
  }
};

export const generatedStreamToken = (userId) => {
  try {
    const userIdStr = userId.toString()
    return streamClient.createToken(userIdStr)
  } catch (error) {
    console.log("Error creating stream token", error)
  }
};
