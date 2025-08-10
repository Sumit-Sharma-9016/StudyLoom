import StudySession from "../models/session.model.js";

export const startOrJoinSession = async (req, res) => {
  try {
    const { groupId } = req.params;
    const userId = req.user._id;

    let session = await StudySession.findOne({ groupId, isActive: true });

    if (session) {
      if (!session.participants.includes(userId)) {
        session.participants.push(userId);
        await session.save();
      }
    } else {
      session = await StudySession.create({
        groupId,
        participants: [userId],
      });
    }

    const populatedSession = await session.populate({
      path: "participants",
      select: "username",
    });

    res.status(200).json({ session: populatedSession });
  } catch (error) {
    console.error("Failed to start/join session:", error);
    res.status(500).json({ message: 'Failed to start or join session.' });
  }
};

export const leaveSession = async (req, res) => {
  try {
    const { groupId } = req.params;
    const userId = req.user._id;

    const session = await StudySession.findOne({ groupId, isActive: true });
    if (!session) return res.status(404).json({ message: "Session not found" });

    //leave session
    session.participants = session.participants.filter(
      (id) => id.toString() !== userId.toString()
    );

    //inactive
    if (session.participants.length === 0) {
      session.isActive = false;
    }

    await session.save();

    res.status(200).json({ message: "Left session" });
  } catch (error) {
    console.error("Failed to leave session:", error);
    res.status(500).json({ message: "Failed to leave session" });
  }
};

