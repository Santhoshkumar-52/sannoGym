const router = require('express').Router()
const { getPlans } = require('../routeControllers/getdataController.js')

router.get('/', getPlans)


module.exports = router;