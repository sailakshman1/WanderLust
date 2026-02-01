import Listing from "../models/listing.js";

// Index - Show all listings
const listingsIndex = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index", { allListings });
}

// New - Show form to create new listing
const renderNewListingForm = (req, res) => {
  res.render("listings/new");
};

// Show - Display specific listing
const showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
  if(!listing){
    req.flash("error","Listing you requested for does not exist!");
    return res.redirect('/listings');
  }
  res.render("listings/show", { listing });
};

// Create - Save new listing to database
const createListing = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;
  const { listing } = req.body;
  listing.owner = req.user._id;
  listing.image = {filename,url};
  await Listing.create(listing);
  req.flash("success","New listing created successfully!");
  res.redirect("/listings");
};

// Edit - Show form to edit existing listing
const renderEditListingForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if(!listing){
    req.flash("error","Listing you requested for does not exist!");
    return res.redirect('/listings');
  }
  
  let originalUrl = listing.image.url;
  let isCloudinaryImage = false;
  
  // Check if it's a Cloudinary URL and apply transformation
  if (originalUrl.includes('/upload')) {
    originalUrl = originalUrl.replace('/upload', '/upload/w_250');
    isCloudinaryImage = true;
  }
  
  res.render("listings/edit", { listing, originalUrl, isCloudinaryImage });
};

// Update - Save changes to existing listing
const updateListing = async (req, res) => {
  let { id } = req.params;
  let newList = req.body.listing;
  // Handle image update if new file uploaded
  if (req.file) {
    newList.image = {
      filename: req.file.filename, // Cloudinary public_id
      url: req.file.path           // Cloudinary URL
    };
  }
  // Update with all changes at once
  await Listing.findByIdAndUpdate(id, { ...newList },{new:true});
  req.flash("success", "Listing updated successfully!");
  res.redirect(`/listings/${id}`);
};

// Destroy - Delete listing from database
const deleteListing = async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success","Listing deleted successfully!");
  res.redirect("/listings");
};

export {
  listingsIndex,
  renderNewListingForm, 
  showListing, 
  createListing, 
  renderEditListingForm, 
  updateListing, 
  deleteListing
};