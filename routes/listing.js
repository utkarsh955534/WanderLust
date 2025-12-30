const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../Models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

/* =====================================================
   INDEX ROUTE (SEARCH + CATEGORY FILTER)
   ===================================================== */
router.get(
  "/",
  wrapAsync(async (req, res) => {
    const { search, category } = req.query;

    let query = {};

    // 🔍 SEARCH
    if (search && search.trim() !== "") {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { country: { $regex: search, $options: "i" } }
      ];
    }

    // 🏷 CATEGORY FILTER
    if (category) {
      query.category = category;
    }

    const listings = await Listing.find(query);

    res.render("listings/index", {
      listings,
      search,
      category
    });
  })
);

/* =====================================================
   NEW LISTING FORM
   ===================================================== */
router.get(
  "/new",
  isLoggedIn,
  listingController.renderNewForm
);

/* =====================================================
   CREATE LISTING
   ===================================================== */
router.post(
  "/",
  isLoggedIn,
  upload.single("listing[image]"),
  validateListing,
  wrapAsync(listingController.createNewListing)
);

/* =====================================================
   SHOW LISTING
   ===================================================== */
router.get(
  "/:id",
  wrapAsync(listingController.showListing)
);

/* =====================================================
   EDIT LISTING FORM
   ===================================================== */
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.editListing)
);

/* =====================================================
   UPDATE LISTING
   ===================================================== */
router.put(
  "/:id",
  isLoggedIn,
  isOwner,
  upload.single("listing[image]"),
  validateListing,
  wrapAsync(listingController.updateListing)
);

/* =====================================================
   DELETE LISTING
   ===================================================== */
router.delete(
  "/:id",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.deleteListing)
);

module.exports = router;
