const express = require('express');
const { addNewStaff } = require('../routeControllers/newStaffController.js')

const newStaffRoute = express.Router();

newStaffRoute.post('/', addNewStaff)

module.exports = newStaffRoute;