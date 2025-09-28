const Loginrouter = require('express').Router();
const { checkLogin } = require("../routeControllers/loginController.js")



Loginrouter.post('/', checkLogin)

module.exports = Loginrouter;