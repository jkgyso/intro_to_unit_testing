const chai = require("chai");
const http = require("chai-http");
const expect = chai.expect;
chai.use(http);

const generateName = require("./helpers/nameGenerator");
const generateRandomString = require("./helpers/idGenerator");
const generateRandomNumber = require("./helpers/numberGenerator");

try {
  const { app, mongoose } = require("../index");

  describe(`s05_activity_test`, function () {
    this.timeout(60000);

    let flightNumber = generateRandomString(6);
    let availableSeats = generateRandomNumber();
    let flightData = generateName();
    let idData = generateRandomString(25);
    let numberData = generateRandomNumber();

    before(async function () {
      await mongoose.connection.close();

      await mongoose.connect(
        "mongodb+srv://admin:admin1234@gysodb.nijqxz1.mongodb.net/flight-app-2?retryWrites=true&w=majority&appName=gysoDB",
        {
          useNewUrlParser: true,
          useUnifiedTopology: true,
        }
      );

      await mongoose.connection.once("open", () =>
        console.log(`Now connected to MongoDB Atlas in Mocha Test`)
      );
    });

    // Tests

    // Expect the APIs repsonse to be 200
    it("test_api_get_all_flights_successful_returns_200", (done) => {
      chai
        .request(app)
        .get("/flights/all")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZGFjYTA2MjQ3MTRjYjYzOTZiY2VkOSIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU2MTQ3NjF9.YbXidwD5g1e3GVGX9G-aTyywHYa99aXgn5S-XsYaqwg"
        )
        .end((err, res) => {
          expect(res).to.have.status(200);
          done(err);
        });
    });

    // Expect the response body to be an array
    it("test_api_get_all_flights_successful_returns_correct_type", (done) => {
      chai
        .request(app)
        .get("/flights/all")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZGFjYTA2MjQ3MTRjYjYzOTZiY2VkOSIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU2MTQ3NjF9.YbXidwD5g1e3GVGX9G-aTyywHYa99aXgn5S-XsYaqwg"
        )
        .end((err, res) => {
          expect(res.body).to.be.an("array");
          done(err);
        });
    });

    // Expect the APIs repsonse to be 200
    it("test_api_get_all_active_flights_successful_returns 200", (done) => {
      chai
        .request(app)
        .get("/flights/active")
        .end((err, res) => {
          expect(res).to.have.status(200);
          done(err);
        });
    });

    // Expect the response body to be an array
    it("test_api_get_all_acive_flights_successful_returns_correct_type", (done) => {
      chai
        .request(app)
        .get("/flights/active")
        .end((err, res) => {
          expect(res.body).to.be.an("array");
          done(err);
        });
    });

    // Expect the APIs response status to be 201
    it("test_api_post_create_flight_successful_returns_201", (done) => {
      chai
        .request(app)
        .post("/flights")
        .type("json")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZGFjYTA2MjQ3MTRjYjYzOTZiY2VkOSIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU2MTQ3NjF9.YbXidwD5g1e3GVGX9G-aTyywHYa99aXgn5S-XsYaqwg"
        )
        .send({
          flightNumber: flightNumber,
          airline: "Delta Airlines",
          origin: "USA",
          destination: "Philippines",
          availableSeats: availableSeats,
          price: 199.99,
        })
        .end((err, res) => {
          expect(res).to.have.status(201);
          done(err);
        });
    });

    //Expect the response body to include all the keys flightNumber, airline, origin, destination, availableSeats and price
    it("test_api_post_create_flight_successful_returns_correct_properties", (done) => {
      chai
        .request(app)
        .post("/flights")
        .type("json")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZGFjYTA2MjQ3MTRjYjYzOTZiY2VkOSIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU2MTQ3NjF9.YbXidwD5g1e3GVGX9G-aTyywHYa99aXgn5S-XsYaqwg"
        )
        .send({
          flightNumber: flightNumber,
          airline: "Delta Airlines",
          origin: "USA",
          destination: "Philippines",
          availableSeats: availableSeats,
          price: 199.99,
        })
        .end((err, res) => {
          expect(res.body).include.all.keys([
            "flightNumber",
            "airline",
            "origin",
            "destination",
            "availableSeats",
            "price",
          ]);
          done(err);
        });
    });

    // Expect the APIs response status to be 200
    it("test_api_get_specific_flight_success_returns_200", (done) => {
      chai
        .request(app)
        .get("/flights/66dad448dda5cfa5998a3360")
        .end((err, res) => {
          expect(res).to.have.status(200);
          done(err);
        });
    });

    // Expect the response body to include all the keys flightNumber, airline, origin, destination, availableSeats, and price
    it("test_api_get_specific_flight_success_returns_correct properties", (done) => {
      chai
        .request(app)
        .get("/flights/66dad448dda5cfa5998a3360")
        .end((err, res) => {
          expect(res.body.flight).include.all.keys([
            "flightNumber",
            "airline",
            "origin",
            "destination",
            "availableSeats",
            "price",
          ]);
          done(err);
        });
    });

    // Expect the APIs response status to be 200
    it("test_api_patch_update_flight_success_returns_200", (done) => {
      chai
        .request(app)
        .patch("/flights/66dad448dda5cfa5998a3360")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZGFjYTA2MjQ3MTRjYjYzOTZiY2VkOSIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU2MTQ3NjF9.YbXidwD5g1e3GVGX9G-aTyywHYa99aXgn5S-XsYaqwg"
        )
        .type("json")
        .send({
          origin: "New Zealand",
          destination: "Australia",
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
          done(err);
        });
    });

    // Expect the response body message to include the message "Flight updated successfully"
    it("test_api_patch_update_flight_success_correct_message", (done) => {
      chai
        .request(app)
        .patch("/flights/66dad448dda5cfa5998a3360")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZGFjYTA2MjQ3MTRjYjYzOTZiY2VkOSIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU2MTQ3NjF9.YbXidwD5g1e3GVGX9G-aTyywHYa99aXgn5S-XsYaqwg"
        )
        .type("json")
        .send({
          origin: "New Zealand",
          destination: "Australia",
        })
        .end((err, res) => {
          expect(res.body.message).to.include("Flight updated successfully");
          done(err);
        });
    });

    // Expect response body updatedFlight to include all the keys flightNumnber, airline, origin, destination, availableSeats, and price
    it("test_api_patch_update_flight_success_returns_correct_properties", (done) => {
      chai
        .request(app)
        .patch("/flights/66dad448dda5cfa5998a3360")
        .set(
          "authorization",
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY2ZGFjYTA2MjQ3MTRjYjYzOTZiY2VkOSIsImVtYWlsIjoiYWRtaW5AbWFpbC5jb20iLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3MjU2MTQ3NjF9.YbXidwD5g1e3GVGX9G-aTyywHYa99aXgn5S-XsYaqwg"
        )
        .type("json")
        .send({
          origin: "New Zealand",
          destination: "Australia",
        })
        .end((err, res) => {
          expect(res.body.updatedFlight).include.all.keys([
            "flightNumber",
            "airline",
            "origin",
            "destination",
            "availableSeats",
            "price",
          ]);
          done(err);
        });
    });

    // Expect the APIs response status to be 200
    it("test_api_post_flights_search_by_flight_number_success_returns_200", (done) => {
      chai
        .request(app)
        .post("/flights/search-by-flight-number")
        .type("json")
        .send({
          flightNumber: "AA123456",
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
          done(err);
        });
    });

    // Expect the response body object instance to include a specific flight number.
    it("test_api_post_flights_search_by_flight_number_success_returns_correct_flightNumber", (done) => {
      chai
        .request(app)
        .post("/flights/search-by-flight-number")
        .type("json")
        .send({
          flightNumber: "AA123456",
        })
        .end((err, res) => {
          expect(res.body[0].flightNumber).to.equal("AA123456");
          done(err);
        });
    });

    // Expct the APIs response status to be 200
    it("test_api_post_flights_search_by_price_success_returns_200", (done) => {
      chai
        .request(app)
        .post("/flights/search-by-price")
        .type("json")
        .send({
          minPrice: 50,
          maxPrice: 100,
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
          done(err);
        });
    });

    //Expect the response body to exist & not be empty
    it("test_api_post_flights_search_by_price_success_returns_non_empty_response", (done) => {
      chai
        .request(app)
        .post("/flights/search-by-price")
        .type("json")
        .send({
          minPrice: 50,
          maxPrice: 100,
        })
        .end((err, res) => {
          expect(res.body.length).to.be.greaterThan(0);
          done(err);
        });
    });

    //  Expect each of the response body object should be within a given price value
    it("test_api_post_flights_search_by_price_success_returns_correct_prices", (done) => {
      chai
        .request(app)
        .post("/flights/search-by-price")
        .type("json")
        .send({
          minPrice: 50,
          maxPrice: 100,
        })
        .end((err, res) => {
          res.body.forEach((flight) => {
            expect(flight.price).to.be.within(50, 100);
          });
          done(err);
        });
    });

    after(async function () {
      await mongoose.connection.close();
    });
  });
} catch (err) {
  console.log(`Flight Reservation App cannot be found.`);
  console.log(err);
}
