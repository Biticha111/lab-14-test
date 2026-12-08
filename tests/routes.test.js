const request = require('supertest')
const app = require('../app')
const feedback = require('../models').Feedback

// Replacing LLM function with mock function with a pre-set return value
// avoid calling the real code - slow, expensive
// not what we are trying to test
// future - we'd write separate tests for LLM feature

jest.mock('../services/message_sorter', () => {
    return jest.fn().mockResolvedValue(['Mock Department'])
})

describe('Home page request', () => {

    it('Should return the home page with the developer name', async () => {
        // AAA
        // Arrange the test scenario
        // Action
        // Assert - did the action work correctly?

        // Arrange -

        // Action - make a request to the home page
        const response = await request(app).get('/')

        // Assert - did things work as expected?
        expect(response.statusCode).toBe(200) // status code for ok
        expect(response.text).toContain('Belay')
    })
})
    it('displays a message Azure', async () => {
        const response = await request(app).get('/')
        expect(response.text).toContain('Azure')
    })

// Test suites - related test for the same features
describe('Post feedback form', () => {

    beforeEach( async () => {// delete everything in the database
        await feedback.destroy({ truncate: true })
    })
    // Happy path - does this work correctly, with valid or expected data
    it('Should store posted feedback in the database', async () => {
        // Arrange - example feedback info
        const exampleFeedback = { name: 'test name', email: 'test@test.com', comments: 'test comments', isCurrentStudent: 'yes' }
        const urlEncodedData = new URLSearchParams(exampleFeedback).toString()

        // Action - send post request, including form data
        const response = await request(app).post('/submit_feedback').send(urlEncodedData)

        // Assert
        // - check user sees thank you message
        expect(response.statusCode).toBe(200)
        expect(response.text).toContain('Thank you for your feedback.')

        // -check there is one new feedback in the database
        const feedbacksInDatabase = await feedback.count()
        expect(feedbacksInDatabase).toBe(1)
        // -check the name, email, comments, isCurrentsStudent are saved in the correct columns
        const firstFeedback = await feedback.findOne()
        expect(firstFeedback.name).toBe('test name')

        expect(firstFeedback).toMatchObject(exampleFeedback)
        // What about departments? LLM feature
        expect(firstFeedback.departments).toEqual['Mock Department']
    })
    // Unhappy paths - weird data, errors handling
    it('Should reject feedback with no comments', async () => {
        const exampleFeedback = { name: 'test name', email: 'test@test.com', comments: '', isCurrentStudent: 'yes' }
        const urlEncodedData = new URLSearchParams(exampleFeedback).toString()

        // action -  request with empty string comments
        const response = await request(app).post('/submit_feedback').send(urlEncodedData)


        // assert -  nothing in database, error message shown to user
        const feedbacksInDatabase = await feedback.count()
        expect(feedbacksInDatabase).toBe(0)

    })

})