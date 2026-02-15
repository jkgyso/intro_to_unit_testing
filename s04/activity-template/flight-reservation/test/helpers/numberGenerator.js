function generateRandomNumber() {
  // Generate a random decimal between 0 and 1
  const randomDecimal = Math.random();

  // Scale the random decimal to the desired range (1 to 5)
  const randomNumber = Math.floor(randomDecimal * 5) + 1;

  return randomNumber;
}

module.exports = generateRandomNumber;