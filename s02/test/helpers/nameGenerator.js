// generates unique name
function generateName() {
  let wordList = [
    "aaberg",
    "aachen",
    "aalborg",
    "aalesund",
    "aalii",
    "aalst",
    "aalto",
    "aam",
    "aara",
    "aarau",
    "aardvark",
    "aardwolf",
    "aaren",
    "aargau",
    "aarhus",
    "aarika",
    "aaron",
    "aaron",
    "aaronaaronic",
    "aaronson",
    "ab",
    "aba",
    "abaca",
    "abacist",
    "aback",
    "abacus",
    "abad",
    "abad",
    "abadan",
    "abaddon",
    "abaft",
    "abagael",
    "abagail",
    "abalone",
    "abamp",
    "abampere",
    "abana",
    "abandon",
    "abandoned",
    "abarca",
  ];

  let chooseWord = wordList[Math.floor(Math.random() * wordList.length)];
  let randomNumber = Math.floor(Math.random() * 1000 + 1);
  return chooseWord + randomNumber;
}

module.exports = generateName;
