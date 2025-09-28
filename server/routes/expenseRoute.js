const express = require('express');
const { getAllExpense, insertExpense } = require('../expenserouteControllers/expenseRouteControllers.js')

const router = express.Router();

router.get('/', getAllExpense)
router.post('/', insertExpense)
router.put('/', (req, res) => {

})
router.delete('/', (req, res) => {

})

router.get('/:id', (req, res) => {

})
router.post('/:id', (req, res) => {

})
router.put('/:id', (req, res) => {

})
router.delete('/:id', (req, res) => {

})

module.exports = router;