const express = require("express");
const {
  handleGetAllUsers,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateUserById
} = require("../controllers/user");

const router = express.Router();

router.route("/")
  .get(handleGetAllUsers)
  .post(handleCreateUserById);

router.get("/:id", handleGetUserById);
router.patch("/:id", handleUpdateUserById);
router.delete("/:id", handleDeleteUserById);

// router.get("/users", async(req, res) => {
//     const allDbUsers=await User.find({});
//     const html = `
//     <ul>
//         ${allDbUsers.map((user) => `<li>${user.firstName}- ${user.email}</li>`).join("")}
//     </ul>
//     `;
//     res.send(html);
// });

module.exports = router;
