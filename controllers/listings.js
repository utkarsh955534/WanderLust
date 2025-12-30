const Listing = require("../Models/listing")
//index controller
module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
};

// New controller
module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
}

//Show Listing Controller 
module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate(
      {
        path: 'reviews',
        populate:
        {
          path: 'author'
        },
      }).populate("owner");
  if (!listing) {
    req.flash("error", "Cannot find that listing!");
    return res.redirect("/listings");
  }
  res.render("listings/show.ejs", { listing });

}

//Create New Listing Controller 
module.exports.createNewListing = async (req, res, next) => {

  let url = req.file.path;
  let filename = req.file.filename;
  console.log(url, "..", filename)
  let listingData = req.body.listing;
  listingData.image = { url, filename }; // wrap string in object
  const newListing = new Listing(listingData);
  newListing.owner = req.user._id;
  await newListing.save();
  req.flash("success", "Successfully created a new listing!");
  res.redirect("/listings");

}

// Edit Listing Controller
module.exports.editListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Cannot find that listing!");
    return res.redirect("/listings");
  }

  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload","/upload/h_250,w_300")
  res.render("listings/edit.ejs", { listing, originalImageUrl });
}

//Update Listing Controller 
module.exports.updateListing = async (req, res) => {

  let { id } = req.params;

  let listingData = req.body.listing;
 let listing =  await Listing.findByIdAndUpdate(id, listingData);
  if(typeof req.file !== "undefined"){
  let url = req.file.path;
  let filename = req.file.filename;
  listing.image = { url, filename };
  await listing.save();
  }
  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`);

}

//Delete Listing Controller
module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing deleted!");

  res.redirect("/listings");
}