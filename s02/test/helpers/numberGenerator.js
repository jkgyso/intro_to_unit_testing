function generateRandomNumber() {
  const randomDecimal = Math.random();

  const randomNumber = Math.floor(randomDecimal * 5) + 1;

  return randomNumber;
}

module.exports = generateRandomNumber;
