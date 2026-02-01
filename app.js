import './envConfig.js';
import express from "express";
import mongoose from "mongoose";
import { fileURLToPath } from "url";
import path from "path";
import methodOverride from "method-override";
import listingsRouter from './routes/listingRoutes.js';
import reviewsRouter from './routes/reviewRoutes.js';
import ejsMate from 'ejs-mate';
import ExpressError from "./utils/ExpressError.js";
import session from "express-session";
import flash from 'connect-flash';
import passport from "passport";
import LocalStrategy from 'passport-local';
import User from "./models/user.js";
import userRouter from './routes/userRouter.js';


const app = express();
const port = 8080;
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const sessionOptions = {
  secret: 'fbehaijsyggedvoaodehfrhbfoihroh',
  resave: false,
  saveUninitialized: true,
  cookie:{
    maxAge:7*24*60*60*1000,
    httpOnly:true
  }
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// ✅ Use app.locals for global data
// app.locals.appName = "Wanderlust";
// app.locals.version = "1.0.0";

// ✅ Use res.locals for request-specific data
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("DB is connected successfully");

    // Start server only after DB connection
    app.listen(port, () => {
      console.log(`App is listening on http://localhost:${port}/listings`);
    });
  } catch (err) {
    console.log("Error in DB connection:", err);
  }
}

// app.get("/testListing", async (req, res) => {
//   try {
//     let sampleListing = new Listing({
//       title: "This is my new building",
//       description: "This is the costly building",
//       image: "",
//       price: 999000,
//       location: "bhimavaram",
//       country: "india",
//     })
//     await sampleListing.save();
//     res.send("saved");
//   } catch (err) {
//     console.log("doc is not created due to ", err);
//   }
// })



//Home Route
// app.get("/", async (req, res) => {
//   res.send("This is Home Route...");
// });


// const { title, description, price, location, country } = req.body;
// const imageFile = req.body["image-file"];
// const imageLink = req.body["image-link"];

//Create Route
// app.post("/listings",validateListing, wrapAsync(async (req, res, next) => {
//   // Option 2: Rename hyphenated keys while destructuring
//   const {
//     title,
//     description,
//     price,
//     location,
//     country,
//     ["image-file"]: imageFile,
//     ["image-link"]: imageLink
//   } = req.body;

//   // Manual validation
//   // if (!title || !description || !price || !location || !country) {
//   //   return next(new ExpressError(400, "Missing required fields!"));
//   // }

//   await Listing.insertOne({
//     title,
//     description,
//     price,
//     location,
//     image: { filename: imageFile || "default.jpg", url: imageLink || "" },
//     country,
//   });
//   res.redirect("/listings");
// }));

// app.get('/demouser',async (req,res)=>{
//   const fakeUser = new User({
//     email:"sai@gmail.com",
//     username:"pspk123",
//   })
//   let data = await User.register(fakeUser,"hello world");
//   res.send(data);
// })

app.use('/listings',listingsRouter);
app.use('/listings/:id/reviews',reviewsRouter);
app.use('/',userRouter);

// 404 handler (runs only if nothing matched)
app.use((req, res, next) => {
  next(new ExpressError(404, "Page not Found!"));
});

//error handling
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "some thing went wrong!" } = err;
  res.status(statusCode).render("error.ejs",{message});
})

main();