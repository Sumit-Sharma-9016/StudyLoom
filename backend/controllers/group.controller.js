import Group from "../models/group.model.js";
import Message from "../models/message.model.js";

export const createGroup = async (req, res) => {
  const owner = req.user;
  const { name, description, type, icon } = req.body;

  if (!name || !type) {
    return res.status(400).json({ message: "Group name and type are required" });
  }

  try {
    const newGroup = new Group({
      name,
      description: description || '',
      type,
      icon: icon || '',
      members: [owner._id],
      owner: owner._id,
      admins: [owner._id],
    });

    await newGroup.save();

    if (type === 'group') {
      owner.groups.push(newGroup._id);
    } else {
      owner.communities.push(newGroup._id);
    }

    await owner.save();

    return res.status(201).json({ message: "Group created", group: newGroup });
  } catch (error) {
    console.error("Create Group Error:", error.message);
    return res.status(500).json({ message: "Internal server error!" });
  }
};



export const getGroups = async (req, res) => {
    const user = req.user;

    try {
        const groups = await Group.find({ members: user._id });
        const groupDataWithMessages = await Promise.all(groups.map(async (group) => {
          const messages = await Message.find({ groupId: group._id })
              .sort({ createdAt: -1 })
              .limit(10)
              .populate('senderId', 'username avatar');
          return {
              ...group.toObject(),
              messages
          };
        }));

        const userGroups = groupDataWithMessages.filter(group => group.type === "group");
        const userCommunities = groupDataWithMessages.filter(group => group.type === "community");

        return res.status(200).json({ userGroups, userCommunities });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({ message: "Internal server error!" });
    }
}

export const addMemberToGroup = async (req, res) => {
  const { groupId } = req.params;
  const { memberId } = req.body;
  const userId = req.user?._id;

  try {
    const group = await Group.findById(groupId);

    if (!group) {
      return res.status(404).json({ message: "Group not found." });
    }

    const isOwner = group.owner?.equals(userId);
    const isAdmin = group.admins?.some(adminId => adminId.equals(userId));

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Unauthorized action." });
    }

    const alreadyMember = group.members.includes(memberId);

    if (alreadyMember) {
      return res.status(400).json({ message: "User already in the group." });
    }

    group.members.push(memberId);
    await group.save();

    res.status(200).json({ message: "Member added successfully." });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
