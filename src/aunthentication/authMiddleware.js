

//import jsonwebtoken and config
const jwt = require('jsonwebtoken');
const config = require('../../config');

//This function verifyToken will verify the token coming from headers 
const verifyToken = (req, res, next) => {
  // Getting the authorization header
  let token = req.headers['authorization'];

  if (!token) {
    return res.status(401).json({ STATUS: 'UNAUTHORIZED' });
  }

  // Support Bearer token format
  if (token.startsWith('Bearer ')) {
    token = token.slice(7);
  }

  try {
    //Synchronously verify given token using a secret to get a decoded token 
    const decoded = jwt.verify(token, config.AUTH_SECRET);
    // Attach claims to request for downstream usage
    req.claims = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ STATUS: 'UNAUTHORIZED' });
  }
};

module.exports = verifyToken;