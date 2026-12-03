const fs = require('fs');
const path = require('path');

const usersPath = path.join(__dirname, '..', 'data', 'users.json');

function getUsers(callback) {
  fs.readFile(usersPath, 'utf8', (error, data) => {
    if (error) {
      callback(error);
      return;
    }

    try {
      callback(null, JSON.parse(data));
    } catch (parseError) {
      callback(parseError);
    }
  });
}

module.exports = getUsers;