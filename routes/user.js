const express = require("express");
const router = express.Router();
const User = require("../Models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { savedRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");
const user = require("../Models/user.js");

//get route for signup
router.get("/signup", userController.renderSignupForm);

//get route for login
router.get("/login", userController.renderLoginForm);

// POST route for signup
router.post("/signup", wrapAsync(userController.signup));

// POST route for login
router.post("/login",
    savedRedirectUrl,
    passport.authenticate("local", { 
    failureRedirect: '/login', 
    failureFlash: true 
}), userController.login
);

//logout route
router.get("/logout", userController.logout);
    
module.exports = router;