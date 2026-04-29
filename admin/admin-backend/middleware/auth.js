const jwt = require('jsonwebtoken');


  const protectAdmin = (req, res, next) => {
  // TEMPORARY BYPASS
  next();
};


module.exports = { protectAdmin };
