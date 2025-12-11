// Return a new user object with username, email, isActive: true, loginCount: 0
const createUser = (username, email) => {
  let username = ""
  let email = ""
  const isActive = true
  let loginCount = 0
};

// Increase the user's loginCount by 1
const incrementLogin = (user) => {
  for (i = 0; i < user.length; i++)
};

// Set isActive to false and delete the email property. Return the user.
const deactivateUser = (user) => {
  let isActive = false
  user.pop

  return (user)
};

// Print each property and value in the format "key: value"
const printUserInfo = (user) => {
  let valueInfo = `key: value`

  console.log(${ valueInfo }(user))
};

// BONUS: Return a true copy of the user object (not a reference)
const cloneUser = (user) => {

};

module.exports = {
  createUser,
  printUserInfo,
  incrementLogin,
  deactivateUser,
  cloneUser,
};
