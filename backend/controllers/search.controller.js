import User from "../models/user.model.js";
import Group from "../models/group.model.js";

export const searchUsers = async (req, res) => {
  try {
    const query = req.query.q?.toLowerCase() || "";

    const users = await User.find({
      username: { $regex: query, $options: "i" },
    }).select("-password");

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Server error fetching users." });
  }
};

export const searchCommunities = async (req, res) => {
  try {
    const query = req.query.q?.toLowerCase() || "";

    const communities = await Group.find({
      type: "community",
      name: { $regex: query, $options: "i" },
    });

    res.status(200).json(communities);
  } catch (error) {
    console.error("Error fetching communities:", error);
    res.status(500).json({ message: "Server error fetching communities." });
  }
};