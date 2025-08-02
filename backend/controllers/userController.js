import User from "../models/User.js";

export const getProfile = (req, res) => {
  res.json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
    profileImage: req.user.profileImage || null,
  });
};

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) return res.status(404).json({ msg: "User not found" });

    user.name = req.body.name || user.name;

    if (req.file) {
      user.profileImage = req.file.filename;
    }

    await user.save();

    res.json({
      msg: "Profile updated successfully ✅",
      name: user.name,
      email: user.email,
      profileImage: user.profileImage,
    });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};
