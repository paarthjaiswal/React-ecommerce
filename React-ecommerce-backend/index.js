const express = require('express');
const server = express()
const mongoose = require('mongoose')
const cors = require('cors');
require('dotenv').config();
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy; 
const { User } = require('./model/User');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const { isAuth, sanitizeUser } = require('./services/common');

const productsRouter = require('./routes/Product');
const categoriesRouter = require('./routes/Categories');
const brandsRouter = require('./routes/Brands');
const usersRouter = require('./routes/User');
const authRouter = require('./routes/Auth');
const cartRouter = require('./routes/Cart');
const ordersRouter = require('./routes/Order');

const SECRET_KEY = 'SECRET_KEY';
const opts = {
  // This tells Passport: "Look for the token in the Authorization Header"
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: SECRET_KEY,
};
server.use(
  session({
    secret: 'keyboard cat',
    resave: false, // don't save session if unmodified
    saveUninitialized: false, // don't create session until something stored
  })
);

server.use(passport.authenticate('session'));
server.use(express.json());
server.use(cors({
  origin: 'http://localhost:5173', // Your React app's URL
  credentials: true,
  exposedHeaders: ['X-Total-Count'] 
}));
// 4. The Strategy
passport.use(
  'local',
  new LocalStrategy(
  { usernameField: 'email' },
  async (email, password, done) => {
    try {
      const user = await User.findOne({ email: email }).exec();
       console.log(user);
       if (!user) {
        // done(error, userObject, options)
        return done(null, false, { message: 'No such user email' });
      }
      crypto.pbkdf2(
        password,
        user.salt,
        310000,
        32,
        'sha256',
        async function (err, hashedPassword) {
          if (!crypto.timingSafeEqual(user.password, hashedPassword)) {
            return done(null, false, { message: 'invalid credentials' });
          }else {
            return done(null, user);
          }
        }
      );
    } catch (err) {
      return done(err);
    }
  }
));

// 3. JWT Strategy (Runs on protected routes like GET /cart)
passport.use(
  'jwt',
  new JwtStrategy(opts, async function (jwt_payload, done) {
    try {
      // The payload contains the ID we packed into the token during login
      const user = await User.findById(jwt_payload.id).exec();
      if (user) {
        // ✅ SUCCESS: Attach the clean user object to req.user
        return done(null, sanitizeUser(user)); 
      } else {
        return done(null, false);
      }
    } catch (err) {
      return done(err, false);
    }
  })
);
// 5. Serialize: What piece of data goes INTO the session cookie? (Just the ID)
passport.serializeUser((user, done) => {
  console.log("new session")
  console.log(user);
  const idToSave = user.id || user._id;
  done(null, idToSave);
});

// 6. Deserialize: When the cookie comes back, how do we get the full user?
passport.deserializeUser(async (id, done) => {
  try {
    // We take the ID from the cookie, find the user in MongoDB, 
    // and attach them to the 'req.user' object for our controllers to use.
    const user = await User.findById(id).exec();
    done(null, user);
  } catch (err) {
    done(err);
  }
});
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("✅ Successfully connected to MongoDB!"))
.catch((err) => console.error("❌ Database connection failed:", err));



server.get('/',(rwq,res)=>{
    res.json({status : 'lol'})
})

server.listen(8080,()=> {
    console.log("server staterd at port 8080")
  })

  server.use('/products', productsRouter.router);
  server.use('/categories', categoriesRouter.router)
  server.use('/brands', brandsRouter.router)
  server.use('/users',isAuth(), usersRouter.router)
  server.use('/auth', authRouter.router)
  server.use('/cart',isAuth(), cartRouter.router)
  server.use('/orders',isAuth(), ordersRouter.router)