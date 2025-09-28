const express = require('express');
const newStaffRoute = require('../routes/newStaff.js')
const Loginrouter = require('../routes/loginRoutes.js')
const newMember = require('../routes/newMember.js')
const getdata = require('../routes/getdata.js')

const router = express.Router();

router.use('/newstaff', newStaffRoute)
router.use('/login', Loginrouter)
router.use('/member', newMember)
router.use('/data', getdata)


module.exports = router;