const User = require("../models/user.model");
//  console.log(User.product,"hi to check")
// CREATE user
exports.createUser = async (req, res) => {
  try {
    const { name, email, age } = req.body;

    const existing = await User.Users.findOne({ email });
    if (existing) {
      
      return res.status(409).json({ message: "Email already exists" });
    }

    const user = await User.Users.create({ name, email, age });
            (console.log("sua7878 =",user.id));

    return res.status(201).json({ message: "User created", user })       
;
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.status(200).json({ users });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET user by ID
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// UPDATE user
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await User.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) return res.status(404).json({ message: "User not found" });

    return res.status(200).json({ message: "User updated", user: updated });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// DELETE user
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "User not found" });

    return res.status(200).json({ message: "User deleted" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

