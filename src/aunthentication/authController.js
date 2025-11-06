

//import the userService and authService module
const userService = require('../Users/userService');
const authService = require('./authService');

//This function will registerUser it will take two parameters
//first the userData second the callback
//call the userService finduser method and also the userService register method
function registerUser(userData, done) {
  userService.findUser(userData.email, (err, existingUser) => {
    if (err) return done(err);
    if (existingUser) return done({ status: 409, message: 'User already exists' });
    return userService.registerUser(userData, done);
  });
}

//This function will loginUser 
//Use the method findUser of userService to first verify and if userfound than call
//the createToken method
function loginUser({ email, password }, done) {
  userService.findUser(email, (err, userData) => {
    if (err) return done(err);
    const isValid = authService.verifyUser({ email, password }, userData);
    if (!isValid) return done({ status: 401, message: 'Unauthorized' });
    const token = authService.createJWT(userData);
    return done(null, token);
  });
}

module.exports = {
  registerUser,
  loginUser,
};