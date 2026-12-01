const passport = require('passport');

exports.isAuth = (req, res, done) => {
  return passport.authenticate('jwt',{ session: false })
};

exports.sanitizeUser = (user)=>{
    return {id:user._id, role:user.role}
}