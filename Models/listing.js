const { number } = require('joi');
const mongoose = require('mongoose');
const review = require('./review.js');
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    url: String,
    filename: String,
  },
  price: {
    type: Number,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  country: {
    type: String,
    required: true
  },



  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Review'
    }
  ],


  category: {
    type: String,
    enum: [
      "Trending",
      "Rooms",
      "Iconic-Cities",
      "Mountains",
      "Castles",
      "Amazing-Pools",
      "Camping",
      "Farms",
      "Arctic",
      "Boats",
      "Domes",
      "Beach"
    ],
    required: true
  },


  owner:{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
});

listingSchema.post('findOneAndDelete', async (listing) => {
  if (listing) {
    await review.deleteMany({_id: {$in: listing.reviews}
 });
  }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;