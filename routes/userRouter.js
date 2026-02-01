import express from 'express';
import wrapAsync from "../utils/wrapAsync.js";
import passport from 'passport';
import { saveRedirectUrl } from '../middlewares/middleware.js';
import { renderSignupForm, signup, renderLoginForm, login, logout } from '../controllers/userControllers.js';
const router = express.Router({ mergeParams: true });

router
    .route('/signup')
    .get(renderSignupForm)
    .post(wrapAsync(signup));

router
    .route('/login')
    .get(renderLoginForm)
    .post(saveRedirectUrl, passport.authenticate('local', {
        failureRedirect: '/login',
        failureFlash: true
    }), login);

router.get('/logout', logout);

export default router;