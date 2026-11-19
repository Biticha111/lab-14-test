const express = require('express')
const router = express.Router()
const Feedback = require('../models').Feedback

router.get('/', function(req, res) {
    Feedback.findAll({ raw: true }).then(allFeedback=> {
        console.log(allFeedback)
        return res.render('admin', { feedback: allFeedback })
    })
})
module.exports = router
