const usermodel = require("../userModel/usermodel");

const Register = async (req, res) => {
  const data = await usermodel.create(req.body);
   res.redirect("/user/login"); 
};

const registerPage = (req, res) => {
  res.render("register");
};

const loginPage = (req, res) => {
  res.render("login");
};

// const Home = (req, res) => {
//   res.render("index");
// };

// const local = (req, res) => {
//   return res.send("logged successful");
// };

module.exports = {
  Register,
  registerPage,
  loginPage
};
