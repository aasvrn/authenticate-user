

//import the required module
const express = require('express');
const router = express.Router();
const userController = require('./userController');

//This get method will get the user with token
router.get('/', (req, res) => {
  //retrive userdata from req claims
  const userdata = req.claims;
  if (!userdata || !userdata.email) {
    return res.status(401).json({ STATUS: 'UNAUTHORIZED' });
  }

  //Calling controller findUser method return the error or result
  userController.findUser(userdata.email, (err, result) => {
    if (err) return res.status(500).json({ STATUS: 'ERROR' });
    if (!result) return res.status(404).json({ STATUS: 'NOT_FOUND' });
    return res.status(200).json({ STATUS: 'OK', data: result });
  });
});

module.exports = router