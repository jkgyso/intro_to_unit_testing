const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
    flightNumber: {
        type: String,
        required: [true, 'Flight Number is Required']
    },
    airline: {
        type: String,
        required: [true, 'Flight Airline is Required']
    },
    origin: {
        type: String,
        required: [true, 'Flight Origin is Required']
    },
    destination: {
        type: String,
        required: [true, 'Flight Destination is Required']
    },
    availableSeats: {
        type: Number,
        required: [true, 'Flight Destination is Required']
    },
    isActive: {
        type: Boolean,
        default: true
    },
    price: {
        type: Number,
        required: [true, 'Flight Price is Required']
    },
    createdOn: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Flight', flightSchema);
