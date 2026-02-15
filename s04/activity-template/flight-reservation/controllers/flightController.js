const Flight = require("../models/Flight");

module.exports.getAll = (req,res) => {

	return Flight.find()
	.then(flights => res.status(200).send( flights ))
	.catch(err => res.status(500).send({ error: "Error in Find", details: err}))

}

module.exports.getAllActive = (req,res) => {

	return Flight.find({isActive : true})
	.then(flights => res.status(200).send( flights ))
	.catch(err => res.status(500).send({ error: "Error in Find", details: err}))
}

module.exports.addFlight = (req,res) => {
	let newFlight = new Flight({
		flightNumber : req.body.flightNumber,
		airline : req.body.airline,
		origin : req.body.origin,
		destination : req.body.destination,
		availableSeats : req.body.availableSeats,
		price : req.body.price
	});

	return newFlight.save()
	.then((flight) => res.status(201).send(flight))
	.catch(err => res.status(500).send({ error: "Error in Save", details: err}))  
}

module.exports.getFlight = (req,res) => {
	return Flight.findById(req.params.flightId)
	.then(flight  => res.status(200).send({ flight }))
	.catch(err => res.status(500).send({ error: "Error in Find", details: err}))  
}

module.exports.updateFlight = (req, res) => {
	let updatedFlight = {
		flightNumber : req.body.flightNumber,
		airline : req.body.airline,
		origin : req.body.origin,
		destination : req.body.destination,
		availableSeats : req.body.availableSeats,
		price : req.body.price
	}

	return Flight.findByIdAndUpdate(req.params.flightId, updatedFlight)
	.then((flight) => res.status(200).send({ 
    	message: 'Flight updated successfully', 
    	updatedFlight: flight 
    }))
	.catch(err => res.status(500).send({ error: "Error in Saving", details: err}))
}

module.exports.searchByFlightNumber = (req,res) => {

	return Flight.find({flightNumber: req.body.flightNumber})
	.then((flight)  => res.status(200).send(flight))
	.catch(err => res.status(500).send({ error: "Error in Find", details: err}))  

}

module.exports.searchByFlightPrice = (req,res) => {

	return Flight.find({
		price: {
		  $gte: req.body.minPrice, // Greater than or equal to minPrice
		  $lte: req.body.maxPrice, // Less than or equal to maxPrice
		}
	  })
	.then((flights)  => res.status(200).send(flights))
	.catch(err => res.status(500).send({ error: "Error in Find", details: err}))  

}