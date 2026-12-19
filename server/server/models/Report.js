
const mongoose = require('mongoose')

const reportSchema = new mongoose.Schema({

    area: {
        type: String,
        required: true
    },

    landmark: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true,
        minlength: 10
    },

    wasteType: {
        type: String,
        enum: ['Household', 'Plastic', 'Construction', 'Other'],
        required: true
    },

    status: {
        type: String,
        enum: ['Reported', 'In Progress', 'Collected'],
        default: 'Reported'
    },

    reportedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, { timestamps: true })

const Report = mongoose.model('Report', reportSchema)

module.exports = Report
