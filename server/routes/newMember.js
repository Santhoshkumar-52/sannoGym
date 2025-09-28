const router = require('express').Router()
const { addMember, getallMembers, updateMember } = require('../routeControllers/newMemberController.js')

// get 
router.get('/:memberId', updateMember)
// post
router.post('/all', getallMembers)
router.post('/', addMember)
// patch / updates
router.patch('/:id', updateMember)

module.exports = router
