const { randomUUID } = require("crypto");
function generateRandomUUID() {
  return randomUUID();
}

module.exports = generateRandomUUID;
