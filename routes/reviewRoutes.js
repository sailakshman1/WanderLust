import express from 'express';
import wrapAsync from "../utils/wrapAsync.js";
import { validateReview, isLoggedIn, isReviewOwner } from '../middlewares/middleware.js';
import { createReview, destroyReview } from '../controllers/reviewControllers.js';

const router = express.Router({ mergeParams: true });

//Post Route
router.post("/", isLoggedIn, validateReview, wrapAsync(createReview));

//delete review
router.delete("/:reviewId", isLoggedIn, isReviewOwner, wrapAsync(destroyReview));

export default router;