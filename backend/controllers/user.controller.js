import User from "../models/user.model.js";
import Group from "../models/group.model.js";

export const getUser = (req, res) => {
    try {
        if (req.user) {
            return res.status(200).json({ user: req.user });
        }
        return res.status(200).json({ user: null });
    } catch (error) {
        console.log("Error:", error.message);
        return res.status(500).json({ message: "Internal server error!" });
    }
}

export const addFriend = async (req, res) => {
    const { friendId } = req.body;
    const userId = req.user._id;

    try {
        if (userId === friendId) {
            return res.status(400).json({ message: "You cannot add yourself." });
        }

        const user = await User.findById(userId);
        const friend = await User.findById(friendId);

        if (!friend) return res.status(404).json({ message: "User not found." });

        if (user.friends.includes(friendId)) {
            return res.status(400).json({ message: "Already a friend." });
        }

        user.friends.push(friendId);
        await user.save();

        res.status(200).json({ message: "Friend added successfully." });
    } catch (error) {
        console.error("Add friend error:", error.message);
        res.status(500).json({ message: "Server error.", error });
    }
}

export const joinCommunity = async (req, res) => {
  const { communityId } = req.body;
  const userId = req.user._id;

  try {
    const community = await Group.findById(communityId);
    if (!community) return res.status(404).json({ message: "Community not found." });

    if (community.members.includes(userId)) {
      return res.status(400).json({ message: "Already a member." });
    }

    community.members.push(userId);
    await community.save();

    res.status(200).json({ message: "Joined community successfully." });
  } catch (error) {
    console.error("Join community error:", error);
    res.status(500).json({ message: "Server error." });
  }
};
