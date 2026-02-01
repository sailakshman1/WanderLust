import express from 'express';
import wrapAsync from "../utils/wrapAsync.js";
import { isLoggedIn, isOwner, validateListing,validateListingUpdate } from '../middlewares/middleware.js';
import {
  listingsIndex,
  renderNewListingForm,
  showListing,
  createListing,
  renderEditListingForm,
  updateListing,
  deleteListing
} from '../controllers/listingControllers.js';
import multer from 'multer';
import { storage } from '../cloudConfig.js';
const upload = multer({storage});
const router = express.Router({ mergeParams: true });

router
  .route("/")
  .get(wrapAsync(listingsIndex)) //Index Route
  .post(isLoggedIn,upload.single('listing[image][file]'),validateListing,wrapAsync(createListing)); //create post

//New Route
router.get("/new", isLoggedIn, renderNewListingForm);

router
  .route("/:id")
  .get(wrapAsync(showListing))//Show Route
  .put(isLoggedIn, isOwner, upload.single('listing[image][file]'),validateListingUpdate, wrapAsync(updateListing))//Edit(DB) Route
  .delete(isLoggedIn, isOwner, wrapAsync(deleteListing));//Delete Route

//Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(renderEditListingForm));

export default router;