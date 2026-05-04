const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'devswarm-demo-secret', {
    expiresIn: '30d',
  });
};

module.exports = generateToken;
