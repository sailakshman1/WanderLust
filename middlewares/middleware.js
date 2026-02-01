import Listing from "../models/listing.js";
import Review from "../models/review.js";
import {listingSchema,listingUpdateSchema,reviewSchema} from "../schema.js";
import ExpressError from "../utils/ExpressError.js";

const isLoggedIn = (req, res,next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "you must be logged in to create listing!");
        return res.redirect('/login');
    }
    next();
}

const saveRedirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

const isOwner = async (req,res,next)=>{
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if(!listing.owner._id.equals(res.locals.currentUser._id)){
    req.flash("error","You are not the owner of this listing");
    return res.redirect(`/listings/${id}`);
  }
  next();
}

// For creating new listings (image required)
const validateListing = (req, res, next) => {
  if (!req.file) {
    req.flash("error", "Image file is required!");
    return res.redirect("back");
  }
  
  req.body.listing.image = {
    filename: req.file.filename,
    url: req.file.path
  };
  
  const { error } = listingSchema.validate(req.body);
  if (error) {
    const errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

// For updating listings (image optional)
const validateListingUpdate = (req, res, next) => {
  // Only add image data if file was uploaded
  if (req.file) {
    req.body.listing.image = {
      filename: req.file.filename,
      url: req.file.path
    };
  }
  
  const { error } = listingUpdateSchema.validate(req.body);
  if (error) {
    const errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

const validateReview = (req,res,next)=>{
  let {error} = reviewSchema.validate(req.body);
  if(error){
    let errMsg = error.details.map((el)=>el.message).join(",");
    throw new ExpressError(400,errMsg);
  }else{
    next();
  }
}

const isReviewOwner = async (req,res,next)=>{
  let { id ,reviewId} = req.params;
  let review = await Review.findById(reviewId);
  if(!review.author._id.equals(res.locals.currentUser._id)){
    req.flash("error","You are not the author of this review");
    return res.redirect(`/listings/${id}`);
  }
  next();
}

export {isLoggedIn,saveRedirectUrl,isOwner,validateListing,validateListingUpdate,validateReview,isReviewOwner};