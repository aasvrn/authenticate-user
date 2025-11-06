

//import users.json file and fs module
const fs = require('fs');
const path = require('path');

const usersFilePath = path.join(__dirname, 'users.json');

//This method will findUser
function findUser(email, done) {
  try {
    const fileContent = fs.readFileSync(usersFilePath, 'utf-8');
    const users = JSON.parse(fileContent);
    const user = users.filter((u) => u.email === email)[0];
    return done(null, user);
  } catch (err) {
    return done(err);
  }
}

//This method will register user
function registerUser(userData, done) {
  try {
    const fileContent = fs.readFileSync(usersFilePath, 'utf-8');
    const users = JSON.parse(fileContent);
    users.push(userData);
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf-8');
    return done(null, userData);
  } catch (err) {
    return done(err);
  }
}

module.exports = {
  findUser,
  registerUser,
};