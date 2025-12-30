const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { reviewSchema } = require("../schema.js");
const Review = require("../Models/review.js");
const Listing = require("../Models/listing.js");
const { isLoggedIn } = require("../middleware.js");
const { validateReview, isReviewAuthor } = require("../middleware.js");
const reviewController = require("../controllers/reviews.js")


//Reviews
//POST Route for reviews
router.post("/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewController.postNewReview));

//DELETE Route for reviews
router.delete("/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(reviewController.deleteReview));


module.exports = router;