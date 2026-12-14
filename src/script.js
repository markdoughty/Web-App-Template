//This is the UI logic
class UserInterface {
  constructor() {}

  static UIgreetUser() {
    const message = generateGreeting(document.getElementById('userInput').value);
    document.getElementById('output').innerText = message;
  }
}

if (typeof module !== 'undefined') {
  module.exports = { UserInterface};
}

