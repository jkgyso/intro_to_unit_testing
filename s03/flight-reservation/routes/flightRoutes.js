const express = require("express");
const router = express.Router();
// const flightController = require("../controllers/flightController");
const auth = require("../auth");
const { verify,verifyAdmin } = require("../auth");

// router.get("/all", verify, verifyAdmin, flightController.getAll)
// router.get("/active", flightController.getAllActive)
// router.post("/", verify, verifyAdmin, flightController.addFlight)
// router.post("/search-by-name", flightController.searchByFlightName)
// router.post("/search-by-price", flightController.searchByFlightPrice)
// router.get("/:flightId", flightController.getFlight)
// router.patch("/:flightId", verify, verifyAdmin, flightController.updateFlight)

module.exports = router;