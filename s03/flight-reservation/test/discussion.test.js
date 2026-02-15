const chai = require("chai");
const http = require("chai-http");
const expect = chai.expect;
chai.use(http);

const generateName = require("./helpers/nameGenerator");
const generateRandomString = require("./helpers/idGenerator");
const generateRandomNumber = require("./helpers/numberGenerator");

try {
  const { app, mongoose } = require("../index");

  describe(`flight_reservation_test_APIs`, function () {
    this.timeout(60000);

    let firstName = generateName();
    let lastName = generateName();
    let email = `${firstName}@mail.com`;
    let flightData = generateName();
    let idData = generateRandomString(25);
    let numberData = generateRandomNumber();

    before(async function () {
      await mongoose.connection.close();

      // Add the database connection. You can copy the connection strings from the index.js file in the flight-reservation project.
      await mongoose.connect(
        "mongodb+srv://admin:admin1234@gysodb.nijqxz1.mongodb.net/flight-app?retryWrites=true&w=majority&appName=gysoDB"
      );

      await mongoose.connection.once("open", () =>
        console.log(`Now connected to MongoDB Atlas in Mocha Test`)
      );
    });

    // Test Case #1
    it("test_api_post_register_user_success", (done) => {
      chai
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          email: email,
          mobileNo: "09123456789",
          password: "12345678",
          country: "Philippines",
        })
        .end((err, res) => {
          expect(res).to.have.status(201);
          // include sending a success message back
          expect(res.body.message).to.include("Registered Successfully");
          done(err);
        });
    });

    // Test Case #2
    it("test_api_post_register_incorrect_email", (done) => {
      chai
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          //   remove the @ symbol to ensure that the test is valid
          email: `${firstName}mail.com`,
          mobileNo: "09123456789",
          password: "12345678",
          country: "Philippines",
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          //   include sending an error message back
          expect(res.body.error).to.include("Email invalid");
          done(err);
        });
    });

    // create a test case that expects the response to have the status 400 when we have an incomplete mobileNo

    // Test Case #3
    it("test_api_post_register_incorrect_mobileNo", (done) => {
      chai
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          email: email,
          mobileNo: "0912345678",
          password: "12345678",
          country: "Philippines",
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          //   include sending an error message back
          expect(res.body.error).to.include("Mobile number invalid");
          done(err);
        });
    });

    // Test Case #4
    it("test_api_post_register_incorrect_password", (done) => {
      chai
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          email: email,
          mobileNo: "09123456780",
          password: "1234567",
          country: "Philippines",
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          //   include sending an error message back
          expect(res.body.error).to.include(
            "Password must be atleast 8 characters"
          );
          done(err);
        });
    });

    after(async function () {
      await mongoose.connection.close();
    });
  });
} catch (err) {
  console.log(`Capstone cannot be found.`);
  console.log(err);
}
