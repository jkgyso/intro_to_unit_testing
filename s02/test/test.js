const chai = require("chai");
const http = require("chai-http");
const expect = chai.expect;

// files to import to randomly generate values
const generateName = require("./helpers/nameGenerator.js");
const generateRandomString = require("./helpers/idGenerator.js");
const generateRandomNumber = require("./helpers/numberGenerator.js");

chai.use(http);

try {
  const { app, mongoose } = require("../capstone-2/index.js");

  describe("test capstone 2 API", function () {
    // configure how long the test suite runs
    this.timeout(60000);

    let firstName;
    let lastName;
    let email;
    let productData;
    let idData;
    let numberData;

    // connects to the MongoDB
    before(async function () {
      // // ensures currently existing MongoDB connection is safely closed
      await mongoose.connection.close();
      //   connects to the MongoDB database
      await mongoose.connect(
        "mongodb+srv://admin:admin1234@gysodb.nijqxz1.mongodb.net/wdc035?retryWrites=true&w=majority&appName=gysoDB",
        { useNewUrlParser: true, useUnifiedTopology: true }
      );
      //   Once connection is established, it should print out info in console.log
      await mongoose.connection.once("open", () =>
        console.log("Now connected to MongoDB Atlas in Mocha Test.")
      );
    });

    // checks each test cases
    beforeEach(async function () {
      //   console.log("I am executed before each test is run");
      // assigns values to the variables
      firstName = generateName();
      lastName = generateName();
      email = `${firstName}@mail.com`;
      productData = generateName();
      idData = generateRandomString(25);
      numberData = generateRandomNumber();
    });

    // checks test cases after a test is run
    afterEach(function () {
      //   console.log("I am executed after each test is run");
      // after running the test case, it will reassign it to empty values to avoid conflicts on other test cases
      firstName = "";
      lastName = "";
      email = "";
      productData = "";
      idData = "";
      numberData = "";
    });

    // Test Case #1
    it("test_api_post_register_user_success_returns_201", (done) => {
      chai
        // references the app
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          email: email,
          mobileNo: "09123456789",
          password: "12345678",
        })
        .end((err, res) => {
          expect(res.status).to.equal(201);
          done();
        });
    });

    // Test Case #2
    // checks if it returns the correct message when a user is registered
    it("test_api_post_register_user_success_returns_correct_message", (done) => {
      chai
        // references the app
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          email: email,
          mobileNo: "09123456789",
          password: "12345678",
        })
        .end((err, res) => {
          expect(res.body.message).to.equal("Registered Successfully");
          done();
        });
    });

    // Test Case #3
    // checks status code if the email is incorrect
    it("test_api_post_register_user_returns_400_if_incorrect_email", (done) => {
      chai
        // references the app
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          email: "error.com",
          mobileNo: "09123456789",
          password: "12345678",
        })
        .end((err, res) => {
          expect(res.status).to.equal(400);
          done();
        });
    });

    // Test Case #4
    // checks the error message for incorrect email
    it("invalid_register_user_returns_message_if_incorrect_email", (done) => {
      chai
        // references the app
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          email: "error.com",
          mobileNo: "09123456789",
          password: "12345678",
        })
        .end((err, res) => {
          expect(res.body.error).to.equal("Email invalid");
          done();
        });
    });

    // Test Case #5
    // check if the mobile number is invalid: status(400)
    it("test_api_post_register_user_incorrect_mobileno_returns_400", (done) => {
      chai
        // references the app
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          email: email,
          mobileNo: "0912345678",
          password: "12345678",
        })
        .end((err, res) => {
          // to.have - alternative way to check if the value didn't meet the condition
          expect(res).to.have.status(400);
          done();
        });
    });

    // Test Case #6
    it("test_api_post_register_user_incorrect_mobileno_returns_message", (done) => {
      chai
        // references the app
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          email: email,
          mobileNo: "0912345678",
          password: "12345678",
        })
        .end((err, res) => {
          // to.include - alternative way to check if the value didn't meet the condition
          //partial match
          expect(res.body.error).to.include("Mobile number invalid");
          done();
        });
    });

    // Test Case #7
    it("test_api_post_register_user_incorrect_password_returns_400", (done) => {
      chai
        // references the app
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          email: email,
          mobileNo: "0912345678",
          password: "1234567",
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          done();
        });
    });

    // Test Case #8

    it("test_api_post_register_user_incorrect_password_returns_message", (done) => {
      chai
        // references the app
        .request(app)
        .post("/users/register")
        .type("json")
        .send({
          firstName: firstName,
          lastName: lastName,
          email: email,
          mobileNo: "09123456789",
          password: "1234567",
        })
        .end((err, res) => {
          // to.include - alternative way to check if the value didn't meet the condition
          //partial match
          expect(res.body.error).to.include(
            "Password must be atleast 8 characters"
          );
          done();
        });
    });

    // Test Case #9
    // Successful login
    it("test_api_post_login_successful_returns_200", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint
        .post("/users/login")
        .type("json")
        .send({
          email: "john@mail.com",
          password: "john1234",
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
          done();
        });
    });

    // Test Case #10
    // check if it returns the correct access/token key
    it("test_api_post_login_successful_returns_correct_properties", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint
        .post("/users/login")
        .type("json")
        .send({
          email: "john@mail.com",
          password: "john1234",
        })
        .end((err, res) => {
          // get all access keys/token when logging in
          expect(res.body).to.include.all.keys("access");
          done();
        });
    });

    // Test Case #11
    // No email found returns status 404
    it("test_api_post_login_no_email_found_returns_404", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint
        .post("/users/login")
        .type("json")
        .send({
          email: "thequickbrownfox@mail.com",
          password: "john1234",
        })
        .end((err, res) => {
          expect(res).to.have.status(404);
          done();
        });
    });

    // Test Case #12
    // No email found returns a message
    it("test_api_post_login_no_email_found_returns_message", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint
        .post("/users/login")
        .type("json")
        .send({
          email: "thequickbrownfox@mail.com",
          password: "john1234",
        })
        .end((err, res) => {
          expect(res.body.error).to.include("No Email Found");
          done();
        });
    });

    // Test Case #13
    // Correct email but incorrect password returns status code
    it("test_api_post_login_incorrect_credentials_returns_401", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint
        .post("/users/login")
        .type("json")
        .send({
          email: "john@mail.com",
          password: "12345678",
        })
        .end((err, res) => {
          expect(res).to.have.status(401);
          done();
        });
    });

    // Test Case #14
    // Correct email but incorrect password returns message
    it("test_api_post_login_incorrect_credentials_returns_message", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint
        .post("/users/login")
        .type("json")
        .send({
          email: "john@mail.com",
          password: "12345678",
        })
        .end((err, res) => {
          expect(res.body.error).to.include("Email and password do not match");
          done();
        });
    });

    // Test Case #15
    // Invalid email returns status code
    it("test_api_post_login_invalid_email_returns_400", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint
        .post("/users/login")
        .type("json")
        .send({
          email: `${firstName}mail.com`,
          password: "12345678",
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          done();
        });
    });

    // Test Case #16
    // Invalid email returns message
    it("test_api_post_login_invalid_email_returns_message", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint
        .post("/users/login")
        .type("json")
        .send({
          email: `${firstName}mail.com`,
          password: "12345678",
        })
        .end((err, res) => {
          expect(res.body.error).to.include("Invalid Email");
          done();
        });
    });

    // Test Case #17
    // GET user details
    it("test_api_get_user_detail_success_returns_200", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint and http method
        .get("/users/details")
        // include user token
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWMwNjVkM2IwYWU4Y2Y3NmQ5MCIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjU0NDk0OTB9.eXG6p27ZIcBODLOAivux1FNKXQf_5gOg7va2GXpkwtc"
        )
        .end((err, res) => {
          expect(res).to.have.status(200);
          done();
        });
    });

    // Test Case #18
    // GET user details - retrieves object
    it("test_api_get_user_detail_success_returns_correct_details", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint and http method
        .get("/users/details")
        // include user token
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWMwNjVkM2IwYWU4Y2Y3NmQ5MCIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjU0NDk0OTB9.eXG6p27ZIcBODLOAivux1FNKXQf_5gOg7va2GXpkwtc"
        )
        .end((err, res) => {
          expect(
            res.body.user,
            "response body returned does not have all instructed properties"
          ).include.all.keys([
            "firstName",
            "lastName",
            "email",
            "mobileNo",
            "isAdmin",
          ]);
          done();
        });
    });

    // Test Case #19
    // GET user details - user not found(non-existing user) - status code
    it("test_api_get_user_not_found_returns_400", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint and http method
        .get("/users/details")
        // include user token
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2YTljMzM1NTNhZjAxNTNkZmFiNTNjOSIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjI0MDIwNjR9.6KBdGZYj-xlVX6GYxZcYT530Moj7I0e8osnS63DbuzI"
        )
        .end((err, res) => {
          expect(res).to.have.status(404);
          done();
        });
    });

    // Test Case #20
    // GET user details - user not found(non-existing user) - error message
    it("test_api_get_user_not_found_returns_message", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint and http method
        .get("/users/details")
        // include user token
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2YTljMzM1NTNhZjAxNTNkZmFiNTNjOSIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjI0MDIwNjR9.6KBdGZYj-xlVX6GYxZcYT530Moj7I0e8osnS63DbuzI"
        )
        .end((err, res) => {
          expect(res.body.error).to.include("User not found");
          done();
        });
    });

    // Test Case #21
    // Patch - setting a user as an admin, returns status message
    it("test_api_patch_set_admin_success_returns_200", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint and http method
        .patch("/users/66d841c065d3b0ae8cf76d90/set-as-admin")
        // include user token
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWQ0NjVkM2IwYWU4Y2Y3NmQ5MiIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU0NDk0MDl9.hj8FCOGPd6gu9CFdNcJcpBS18xq8ouw7-MsidOzPZOs"
        )
        // need to add type since we're updating something from the user details
        .type("json")
        .end((err, res) => {
          expect(res).to.have.status(200);
          done();
        });
    });

    // Test Case #22
    // Patch - setting a user as an admin, returns boolean true
    it("test_api_patch_set_admin_success_returns_boolean_true", (done) => {
      chai
        // references the app
        .request(app)
        //   change endpoint and http method
        .patch("/users/66d84d7427569936dc678de7/set-as-admin")
        // include user token
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWQ0NjVkM2IwYWU4Y2Y3NmQ5MiIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU0NDk0MDl9.hj8FCOGPd6gu9CFdNcJcpBS18xq8ouw7-MsidOzPZOs"
        )
        // need to add type since we're updating something from the user details
        .type("json")
        .end((err, res) => {
          expect(res.body.updatedUser.isAdmin).to.equal(true);
          done();
        });
    });

    // Test 23
    // To test this correctly, update the URL with an incorrect user ID.
    // Also, replace the JWT in the `set` method with the admin user's JWT obtained from the previous step.
    // Alternatively, you can use Postman to log in as an admin user to generate a new JWT and then use that JWT in your test.
    it("test_api_patch_set_admin_error_returns_500", (done) => {
      chai
        .request(app)
        // incorrect user ID
        .patch("/users/1/set-as-admin")
        // JWT for admin user
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWQyOTc4ODE0MjQ0Yjg4MzE3ZSIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU0NDk0MDh9.mMDRSYDWRDOAlob1WMAg-mweV4xK-3HsyYhUGs-jwUM"
        )
        .type("json")
        .end((err, res) => {
          expect(res).to.have.status(500);
          done(err);
        });
    });

    // Test 24
    it("test_api_patch_set_admin_error_returns_correct_message", (done) => {
      chai
        .request(app)
        // incorrect user ID
        .patch("/users/1/set-as-admin")

        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWQyOTc4ODE0MjQ0Yjg4MzE3ZSIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU0NDk0MDh9.mMDRSYDWRDOAlob1WMAg-mweV4xK-3HsyYhUGs-jwUM"
        )
        .type("json")
        .end((err, res) => {
          expect(res.body.error).to.include("Failed in Find");
          done(err);
        });
    });

    // Test 25
    // To test this correctly, using postman, register a new user with different details. Then using postman again, get their token from login.
    it("test_api_patch_user_update_password_success_returns_201", (done) => {
      chai
        .request(app)
        .patch("/users/update-password")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWJjOTc4ODE0MjQ0Yjg4MzE3YyIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjU0NDk0NDl9.9Cw2y42uiVrOMj8qEr1R5vw9hVzuZdWoJ9eP_5rxaTQ"
        )
        .send({ password: "newpassword" }) // Make sure to include the password field
        .end((err, res) => {
          //console.log(res.body)

          expect(res).to.have.status(201);
          done(err);
        });
    });

    // Test 26
    it("test_api_patch_user_update_password_success_returns_correct_message", (done) => {
      chai
        .request(app)
        .patch("/users/update-password")

        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWJjOTc4ODE0MjQ0Yjg4MzE3YyIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjU0NDk0NDl9.9Cw2y42uiVrOMj8qEr1R5vw9hVzuZdWoJ9eP_5rxaTQ"
        )
        .send({ password: "newpassword" }) // Make sure to include the password field
        .end((err, res) => {
          expect(res.body.message).to.include("Password reset successfully");
          done(err);
        });
    });

    // Test 27
    // To test this correctly, replace the JWT in the `set` method with the admin user's JWT from the previous step.
    // Alternatively, use Postman to log in as the admin user to generate a new JWT, and then use that new JWT in your test.
    it("test_api_get_all_products_successful_returns_200", (done) => {
      chai
        .request(app)
        .get("/products/all")
        // JWT for admin user
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWQyOTc4ODE0MjQ0Yjg4MzE3ZSIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU0NDk0MDh9.mMDRSYDWRDOAlob1WMAg-mweV4xK-3HsyYhUGs-jwUM"
        )
        .end((err, res) => {
          expect(res).to.have.status(200);
          done(err);
        });
    });

    // Test 28
    it("test_api_get_all_products_successful_returns_correct_type", (done) => {
      chai
        .request(app)
        .get("/products/all")
        // JWT for admin user
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWQyOTc4ODE0MjQ0Yjg4MzE3ZSIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU0NDk0MDh9.mMDRSYDWRDOAlob1WMAg-mweV4xK-3HsyYhUGs-jwUM"
        )
        .end((err, res) => {
          expect(res.body).to.be.an("array");
          done(err);
        });
    });

    // after running the test case, it would close the mongoDB connection
    after(async function () {
      await mongoose.connection.close();
    });
  });
} catch (err) {
  console.log(err);
}
