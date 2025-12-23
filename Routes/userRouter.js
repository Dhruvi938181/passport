const express = require("express");
const {  registerPage, loginPage,Register } = require("../Controller/userController");

const passport = require("passport");

const U_router = express.Router();

U_router.get("/register", registerPage);
U_router.get("/login", loginPage);

U_router.post("/register", Register);
// U_router.post("/login", Login);

// U_router.post("/login", passport.authenticate("local"), local);

// U_router.post(
//   "/local",
//   passport.authenticate("local", {
//     successRedirect: "/blog",
//     failureRedirect: "/user/login",
//   })
// );

U_router.post("/local", (req, res, next) => {
  passport.authenticate("local", (err, user) => {

    if (err) return next(err);

    if (!user) {
      return res.redirect("/user/login");
    }

    req.logIn(user, (err) => {
      if (err) return next(err);

      // ✅ SESSION SAVE + REDIRECT
      return res.redirect("/blog?success=1");
    });

  })(req, res, next);
});



module.exports = U_router;
