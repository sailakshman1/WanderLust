import User from "../models/user.js";


const renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

const signup = async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ username, email });
        const registeredUser = await User.register(newUser, password);
        // console.log(registeredUser);
        req.login(registeredUser,(err) => {
            if (err) {
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust");
            res.redirect('/listings');
        })
    } catch (e) {
        req.flash("error", e.message);
        res.redirect('/SignUp');
    }
};

const renderLoginForm = (req, res) => {
    res.render("users/login");
};

const login = async (req, res) => {
    req.flash("success", "Welcome to Wanderlust!You are logged in!");
    let redirectUrl = res.locals.redirectUrl || '/listings';
    res.redirect(redirectUrl);
};

const logout = (req, res, next) => {
    // Check if user is actually logged in
    if (!req.isAuthenticated()) {
        req.flash("error", "You are not logged in!");
        return res.redirect('/listings');
    }

    req.logout((err) => {
        if (err) {
            console.log(err);
            return next(err);
        }
        req.flash("success", "You are logged out!");
        res.redirect('/listings');
    })
};

export {renderSignupForm,signup,renderLoginForm,login,logout};