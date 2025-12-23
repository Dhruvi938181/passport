const express = require("express");
const db = require("./config/db");
const path = require("path");
const passport=require('passport')
const session=require('express-session')
const U_router = require("./Routes/userRouter");
const B_router = require("./Routes/blogRouter");
const cookieParser = require("cookie-parser");
const LocaleAuth = require("./middleware/LocalAuth");

const app = express();
app.use(session({secret:'Keyboard cat',resave:true,saveUninitialized:true}))
LocaleAuth(passport)
app.use(passport.initialize());
app.use(passport.session());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use("/user", U_router);
app.use("/blog",B_router)

app.listen(6700, () => {
  console.log("server listen");
});

 