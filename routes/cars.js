const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const ensureLoggedIn = require('../middleware/auth');

// Show list of cars
router.get('/', ensureLoggedIn, async (req, res) => {
  try {
    const cars = await Car.find().populate('rentedBy');
    res.render('cars', { cars, userId: req.session.user.id });
  } catch (err) {
    console.error(err);
    res.redirect('/');
  }
});

// Return a rented car
router.post('/:id/return', ensureLoggedIn, async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) return res.redirect('/cars');

    if (!car.rentedBy || car.rentedBy.toString() !== req.session.user.id) {
      // Not rented by this user
      return res.redirect('/cars');
    }

    car.rentedBy = null;
    car.returnDate = '';
    await car.save();

    res.redirect('/cars');
  } catch (err) {
    console.error(err);
    res.redirect('/cars');
  }
});

// Show booking form for a specific car
router.get('/:id/book', ensureLoggedIn, async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.redirect('/cars');

    if (car.rentedBy) {
      // Car already rented
      return res.redirect('/cars');
    }

    res.render('booking', { car, error: null });
  } catch (err) {
    console.error(err);
    res.redirect('/cars');
  }
});

// Handle booking form submission
router.post('/:id/book', ensureLoggedIn, async (req, res) => {
  try {
    const { returnDate } = req.body;
    const car = await Car.findById(req.params.id);

    if (!car) return res.redirect('/cars');

    if (car.rentedBy) return res.redirect('/cars');

    if (!returnDate) {
      return res.render('booking', { car, error: 'Please provide a return date' });
    }

    car.rentedBy = req.session.user.id;
    car.returnDate = returnDate;

    await car.save();

    res.redirect('/cars');
  } catch (err) {
    console.error(err);
    res.redirect('/cars');
  }
});

module.exports = router;
