const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')

const app = express()

const authRoutes = require('./routes/authRoutes')
const reportRoutes = require('./routes/reportRoutes')
const adminRoutes = require('./routes/adminRoutes')

const errorMiddleware = require('./middleware/errorMiddleware')

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Smart Waste Management Backend is Running!')
})

app.use('/api/auth', authRoutes)
app.use('/api/reports', reportRoutes)
app.use('/api/admin', adminRoutes)

app.use(errorMiddleware)

const PORT = process.env.PORT || 5000

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
})