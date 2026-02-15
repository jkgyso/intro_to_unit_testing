const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const flightRoutes = require("./routes/flightRoutes");
const userRoutes = require("./routes/userRoutes");

// Add the database connection
mongoose.connect(
  "mongodb+srv://admin:admin1234@gysodb.nijqxz1.mongodb.net/flight-app-2?retryWrites=true&w=majority&appName=gysoDB",
  { useNewUrlParser: true, useUnifiedTopology: true }
);
mongoose.connection.once("open", () =>
  console.log("Now connected to MongoDB Atlas.")
);

// Server setup
const app = express();

//To be updated
const corsOptions = {
  origin: ["http://localhost:3000"],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//connect routes
app.use("/users", userRoutes);
app.use("/flights", flightRoutes);

app.listen(process.env.PORT || 4000, () => {
  console.log(`API is now online on port ${process.env.PORT || 4000}`);
});

module.exports = { app, mongoose };
