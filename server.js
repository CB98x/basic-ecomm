// Bring in the Express library. Keep it in a box named express.
const express = require('express')

// Run express to make an app. Keep it in a box named app.
const app = express()

// When someone asks for '/', run this function. Open it.
app.get('/', (req, res) => {
    // Inside the function: reply with Hello.
    res.send('Hello')
    // Close the function, then close app.get(
})

// Listen on port 3000. Print a message so you know it's running.
app.listen(3000, () => console.log('Listening on port 3000'))

