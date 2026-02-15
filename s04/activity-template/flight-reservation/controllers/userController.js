const User = require("../models/User");
const bcrypt = require("bcryptjs");
let salt = bcrypt.genSaltSync(10);
const auth = require("../auth");

module.exports.registerUser = (req, res) => {
  if (!req.body.email.includes("@")) {
    return res.status(400).send({ error: "Email invalid" });
  } else if (req.body.mobileNo.length !== 11) {
    return res.status(400).send({ error: "Mobile number invalid" });
  } else if (req.body.password.length < 8) {
    return res
      .status(400)
      .send({ error: "Password must be atleast 8 characters" });
  } else {
    let newUser = new User({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      mobileNo: req.body.mobileNo,
      password: bcrypt.hashSync(req.body.password, 10),
      country: req.body.country,
    });

    newUser
      .save()
      .then((user) =>
        res.status(201).send({ message: "Registered Successfully" })
      )
      .catch((err) => res.status(500).send({ error: "Error in saving" }));
  }
};

module.exports.loginUser = (req, res) => {
  if (req.body.email.includes("@")) {
    User.findOne({ email: req.body.email })
      .then((result) => {
        if (result == null) {
          return res.status(404).send({ error: "No Email Found" });
        } else {
          const isPasswordCorrect = bcrypt.compareSync(
            req.body.password,
            result.password
          );
          if (isPasswordCorrect) {
            return res
              .status(200)
              .send({ access: auth.createAccessToken(result) });
          } else {
            return res
              .status(401)
              .send({ error: "Email and password do not match" });
          }
        }
      })
      .catch((err) => res.status(500).send({ error: "Error in find" }));
  } else {
    return res.status(400).send({ error: "Invalid Email" });
  }
};

module.exports.getProfile = (req, res) => {
  const userId = req.user.id;

  return User.findById(userId)
    .then((user) => {
      if (!user) {
        res.status(404).send({ error: "User not found" });
      }

      // Exclude sensitive information like password
      user.password = undefined;
      return res.status(200).send({ user });
    })
    .catch((err) =>
      res
        .status(500)
        .send({ error: "Failed to fetch user profile", details: err })
    );
};
