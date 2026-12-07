const express = require('express')
const router = express.Router()
const Feedback = require('../models').Feedback
const identifyDepartment = require('../services/message_sorter')

router.get('/', function (req, res, next) {
    res.render('index', { title: 'Student Feedback', author: 'Belay',
        timePageLoaded: new Date()

    })
})

router.get('/feedback_form', function (req, res, next) {
    res.render('student_feedback_form')
})

router.post('/submit_feedback', function (req, res, next) {
    const formData = req.body
    console.log(formData)

    // res.render('thank_you', {
    //    name: formData.name,
    //    email: formData.email,
    //    comments: formData.comments,
    //    isCurrentsStudents: formData.isCurrentStudent
    // })

    Feedback.create(formData)
        .then( (newFeedback) => { // this code will run if the feedback is saved
            res.render('thank_you', { ...formData })
            identifyDepartment(formData.comments).then( departments => {
                // update the new feedback that was just saved and add the departments.
                newFeedback.update(
                    {departments: departments}, // what to change
                    {where: { id: newFeedback._id }},  // which rows to change - only the row that matches the id
                )
            }).catch( err => {return next(err)} )
        })
        .catch(function (err) {
            res.locals.message = 'Error saving feedback. Please try again.'
            next(err)
        })
    // TODO save and send the messages to the relevant department
})

module.exports = router
