const chai = require("chai");
const http = require("chai-http");
const expect = chai.expect;

const generateName = require("./helpers/nameGenerator.js");
const generateRandomString = require("./helpers/idGenerator.js");
const generateRandomNumber = require("./helpers/numberGenerator.js");

chai.use(http);

try {
  const { app, mongoose } = require("../capstone-2/index.js");

  describe("test capstone 2 API activity", function () {
    this.timeout(60000);

    let name;
    let price;
    let productData;
    let idData;
    let numberData;

    before(async function () {
      await mongoose.connection.close();
      await mongoose.connect(
        "mongodb+srv://admin:admin1234@gysodb.nijqxz1.mongodb.net/wdc035?retryWrites=true&w=majority&appName=gysoDB",
        { useNewUrlParser: true, useUnifiedTopology: true }
      );
      await mongoose.connection.once("open", () =>
        console.log("Now connected to MongoDB Atlas in Mocha Test.")
      );
    });

    beforeEach(async function () {
      name = generateName();
      price = generateRandomNumber();
      productData = generateName();
      idData = generateRandomString(25);
      numberData = generateRandomNumber();
    });

    afterEach(function () {
      name = "";
      price = "";
      productData = "";
      idData = "";
      numberData = "";
    });

    // Expect response to have status of 200
    it("test_api_get_all_active_products_successful_returns_200", (done) => {
      chai
        .request(app)
        .get("/products/active")
        .end((err, res) => {
          expect(res).to.have.status(200);
          done(err);
        });
    });

    // Expect the API's response body to be an array
    it("test_api_get_all_active_products_successful_returns_correct_type", (done) => {
      chai
        .request(app)
        .get("/products/active")
        .end((err, res) => {
          expect(res.body).to.be.an("array");
          done(err);
        });
    });

    // Expect the response status to be 400
    it("test_api_get_all_products_verify_returns_400", (done) => {
      chai
        .request(app)
        .get("/products/all")
        .end((err, res) => {
          expect(res).to.have.status(400);
          done(err);
        });
    });

    // Expect the response body auth value to include "Failed. No Token"
    it("test_api_get_all_products_verify_returns_auth_value", (done) => {
      chai
        .request(app)
        .get("/products/all")
        .end((err, res) => {
          expect(res.body.auth).to.include("Failed. No Token");
          done(err);
        });
    });

    // Expect the response status to be 403
    it("test_api_get_all_products_verifyAdmin_returns_403", (done) => {
      chai
        .request(app)
        .get("/products/all")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWMwNjVkM2IwYWU4Y2Y3NmQ5MCIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjU0NTg4MTd9.aYyJ-SU6LRxWyIf154KKPPawmhTZkM_WC7-s6zp4ab0"
        )
        .end((err, res) => {
          expect(res).to.have.status(403);
          done(err);
        });
    });

    // Expect the response body auth value to include "Failed. No Token"
    it("test_api_get_all_products_verify_returns_correct_auth_value", (done) => {
      chai
        .request(app)
        .get("/products/all")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWMwNjVkM2IwYWU4Y2Y3NmQ5MCIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjU0NTg4MTd9.aYyJ-SU6LRxWyIf154KKPPawmhTZkM_WC7-s6zp4ab0"
        )
        .end((err, res) => {
          expect(res.body.auth).to.include("Failed");
          done(err);
        });
    });

    // Expect the response body message value to include 'Action Forbidden"
    it("test_api_get_all_products_verify_returns_correct_message", (done) => {
      chai
        .request(app)
        .get("/products/all")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWMwNjVkM2IwYWU4Y2Y3NmQ5MCIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjU0NTg4MTd9.aYyJ-SU6LRxWyIf154KKPPawmhTZkM_WC7-s6zp4ab0"
        )
        .end((err, res) => {
          expect(res.body.message).to.include("Action Forbidden");
          done(err);
        });
    });

    // Expect the response status to be "201"
    it("test_api_post_create_product_successful_returns_201", (done) => {
      chai
        .request(app)
        .post("/products")
        .type("json")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWQ0NjVkM2IwYWU4Y2Y3NmQ5MiIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU0NDk0MDl9.hj8FCOGPd6gu9CFdNcJcpBS18xq8ouw7-MsidOzPZOs"
        )
        .send({
          name: name,
          description: "This is a test description",
          price: price,
        })
        .end((err, res) => {
          expect(res).to.have.status(201);
          done(err);
        });
    });

    // Expect the response body to include all keys of "name", "description", "price", "isActive", and "createdOn"
    it("test_api_post_create_product_successful_returns_correct_properties", (done) => {
      chai
        .request(app)
        .post("/products")
        .type("json")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWQ0NjVkM2IwYWU4Y2Y3NmQ5MiIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU0NDk0MDl9.hj8FCOGPd6gu9CFdNcJcpBS18xq8ouw7-MsidOzPZOs"
        )
        .send({
          name: name,
          description: "This is a test description",
          price: price,
        })
        .end((err, res) => {
          expect(res.body).include.all.keys([
            "name",
            "description",
            "price",
            "isActive",
            "createdOn",
          ]);
          done(err);
        });
    });

    // Expect the response status to be 200
    it("test_api_get_specific_product_success_returns_200", (done) => {
      chai
        .request(app)
        .get("/products/66d8741a65d3b0ae8cf76d98")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWMwNjVkM2IwYWU4Y2Y3NmQ5MCIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjU0NTg4MTd9.aYyJ-SU6LRxWyIf154KKPPawmhTZkM_WC7-s6zp4ab0"
        )
        .end((err, res) => {
          expect(res).to.have.status(200);
          done(err);
        });
    });

    // Expect the response body to include all keys of "name", "description", "price", "isActive" and "createdOn"
    it("test_api_get_specific_product_success_returns_correct_properties", (done) => {
      chai
        .request(app)
        .get("/products/66d8741a65d3b0ae8cf76d98")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZDg0MWMwNjVkM2IwYWU4Y2Y3NmQ5MCIsImVtYWlsIjoiam9obkBtYWlsLmNvbSIsImlzQWRtaW4iOmZhbHNlLCJpYXQiOjE3MjU0NTg4MTd9.aYyJ-SU6LRxWyIf154KKPPawmhTZkM_WC7-s6zp4ab0"
        )
        .end((err, res) => {
          expect(res.body.product).include.all.keys([
            "name",
            "description",
            "price",
            "isActive",
            "createdOn",
          ]);
          done(err);
        });
    });

    after(async function () {
      await mongoose.connection.close();
    });
  });
} catch (err) {
  console.log(err);
}
