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

    //Expect the response status to be "200"

    it("test_api_post_login_successful_returns_200", (done) => {
      chai
        .request(app)
        .post("/users/login")
        .type("json")
        .send({
          email: "john@mail.com",
          password: "john1234",
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
          done(err);
        });
    });

    // Expect the response body to have a property called access
    it("test_api_post_login_successful_returns_correct_properties", (done) => {
      chai
        .request(app)
        .post("/users/login")
        .type("json")
        .send({
          email: "john@mail.com",
          password: "john1234",
        })
        .end((err, res) => {
          expect(res.body).to.include.all.keys("access");
          done(err);
        });
    });

    // Expect the response status be 404
    it("test_api_post_login_no_email_found_returns_404", (done) => {
      chai
        .request(app)
        .post("/users/login")
        .type("json")
        .send({
          email: "thejohn@mail.com",
          password: "john1234",
        })
        .end((err, res) => {
          expect(res).to.have.status(404);
          done(err);
        });
    });

    //Expect the response body error to have a message of "No Email Found"
    it("test_api_post_login_no_email_found_returns_correct_error_message", (done) => {
      chai
        .request(app)
        .post("/users/login")
        .type("json")
        .send({
          email: "thejohn@mail.com",
          password: "john1234",
        })
        .end((err, res) => {
          expect(res.body.error).to.include("No Email Found");
          done(err);
        });
    });

    // Expect the response status to be 401
    it("test_api_post_login_incorrect_credentials_returns_401", (done) => {
      chai
        .request(app)
        .post("/users/login")
        .type("json")
        .send({
          email: "john@mail.com",
          password: "john123",
        })
        .end((err, res) => {
          expect(res).to.have.status(401);
          done(err);
        });
    });

    //Expect the response body error to have a message of "Email and password do not match"
    it("test_api_post_login_incorrect_credentials_returns_correct_error_message", (done) => {
      chai
        .request(app)
        .post("/users/login")
        .type("json")
        .send({
          email: "john@mail.com",
          password: "john123",
        })
        .end((err, res) => {
          expect(res.body.error).to.include("Email and password do not match");
          done(err);
        });
    });

    // Expect the response status to be "400"
    it("test_api_post_login_incorrect_email_returns_400", (done) => {
      chai
        .request(app)
        .post("/users/login")
        .type("json")
        .send({
          email: "johnmail.com",
          password: "john123",
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          done(err);
        });
    });

    //Expect the response body error have a message of Invalid Email
    it("test_api_post_login_incorrect_email_returns_correct_error_message", (done) => {
      chai
        .request(app)
        .post("/users/login")
        .type("json")
        .send({
          email: "johnmail.com",
          password: "john123",
        })
        .end((err, res) => {
          expect(res.body.error).to.include("Invalid Email");
          done(err);
        });
    });

    // STRETCH GOALS
    // Expect the response status to be 200
    it("test_api_get_user_detail_success_returns_200", (done) => {
      chai
        .request(app)
        .get("/users/details")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDlhODE2ZjUyYzE0Mjc2ODczNTk0MCIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjU1NDE3NjZ9.CUZrSVe3-WueTdffhCdfiqB_8d4a68Mpp_b9KROB_js"
        )
        .end((err, res) => {
          expect(res).to.have.status(200);
          done(err);
        });
    });

    // Expect the response body user to have all properties of firstName, lastName, email, mobileNo, country, and isAdmin
    it("test_api_get_user_detail_success_returns_correct_properties", (done) => {
      chai
        .request(app)
        .get("/users/details")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDlhODE2ZjUyYzE0Mjc2ODczNTk0MCIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjU1NDE3NjZ9.CUZrSVe3-WueTdffhCdfiqB_8d4a68Mpp_b9KROB_js"
        )
        .end((err, res) => {
          expect(res.body.user).include.all.keys([
            "firstName",
            "lastName",
            "email",
            "mobileNo",
            "country",
            "isAdmin",
          ]);
          done(err);
        });
    });

    // Expect the response status to be "404"
    it("test_api_get_user_detail_user_not_found_returns_404", (done) => {
      chai
        .request(app)
        .get("/users/details")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDlhZjJhZDQ2Y2E1N2M3ODdjZTkyZiIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjpmYWxzZSwiaWF0IjoxNzI1NTQyMjQ2fQ.cV45yOZVuMHPxTR4AEvd2PKuOv6286RMRCsHPIIZIps"
        )
        .end((err, res) => {
          expect(res.body.error).to.include("User not found");
          done(err);
        });
    });

    // Expect the response body error to have a message of "user not found"
    it("test_api_get_user_detail_user_not_found_returns_correct_error_message", (done) => {
      chai
        .request(app)
        .get("/users/details")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDlhZjJhZDQ2Y2E1N2M3ODdjZTkyZiIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjpmYWxzZSwiaWF0IjoxNzI1NTQyMjQ2fQ.cV45yOZVuMHPxTR4AEvd2PKuOv6286RMRCsHPIIZIps"
        )
        .end((err, res) => {
          expect(res).to.have.status(404);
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
