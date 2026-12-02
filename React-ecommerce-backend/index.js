const path = require('path');
const express = require('express');
const server = express();
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ path: path.join(__dirname, '.env') });
require('dotenv').config();
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const { User } = require('./model/User');
const crypto = require('crypto');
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

const SECRET_KEY = process.env.JWT_SECRET_KEY || 'SECRET_KEY';
const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: SECRET_KEY,
};

let cached = global.__mongooseConn;
if (!cached) {
  cached = global.__mongooseConn = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI environment variable is not defined');
    }
    cached.promise = mongoose.connect(process.env.MONGODB_URI).then((m) => m);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

server.use(express.json());
server.use(
  cors({
    origin: true,
    credentials: true,
    exposedHeaders: ['X-Total-Count'],
  })
);
server.use(passport.initialize());

passport.use(
  'local',
  new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
    try {
      const user = await User.findOne({ email }).exec();
      if (!user) {
        return done(null, false, { message: 'No such user email' });
      }
      crypto.pbkdf2(
        password,
        user.salt,
        310000,
        32,
        'sha256',
        function (err, hashedPassword) {
          if (err) return done(err);
          if (!crypto.timingSafeEqual(user.password, hashedPassword)) {
            return done(null, false, { message: 'invalid credentials' });
          }
          return done(null, user);
        }
      );
    } catch (err) {
      return done(err);
    }
  })
);

passport.use(
  'jwt',
  new JwtStrategy(opts, async function (jwt_payload, done) {
    try {
      const user = await User.findById(jwt_payload.id).exec();
      if (user) {
        return done(null, sanitizeUser(user));
      }
      return done(null, false);
    } catch (err) {
      return done(err, false);
    }
  })
);

server.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('Database connection failed:', err);
    res.status(500).json({ message: 'Database connection failed' });
  }
});

server.get('/api', (req, res) => {
  res.json({ status: 'ok' });
});

server.use('/api/products', productsRouter.router);
server.use('/api/categories', categoriesRouter.router);
server.use('/api/brands', brandsRouter.router);
server.use('/api/users', isAuth(), usersRouter.router);
server.use('/api/auth', authRouter.router);
server.use('/api/cart', isAuth(), cartRouter.router);
server.use('/api/orders', isAuth(), ordersRouter.router);

if (require.main === module) {
  const PORT = process.env.PORT || 8080;
  connectDB()
    .then(() => console.log('Successfully connected to MongoDB!'))
    .catch((err) => console.error('Database connection failed:', err));

  server.listen(PORT, () => {
    console.log(`server started at port ${PORT}`);
  });
}

module.exports = server;