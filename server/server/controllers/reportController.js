
const Report = require('../models/Report')
const mongoose = require('mongoose')
const User = require('../models/UserModel')

// Create Garbage Report
const createReport = async (req, res) => {
    try {
        const { area, landmark, description, wasteType } = req.body

        if (!area || !landmark || !description || !wasteType) {
            return res.status(400).json({ message: 'Please fill all fields' })
        }

        const report = await Report.create({
            area,
            landmark,
            description,
            wasteType,
            reportedBy: req.user.id
        })

        res.status(201).json({
            message: 'Report created successfully',
            report
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Get Logged-in User Reports
const getMyReports = async (req, res) => {
    try {
        const reports = await Report.find({
            reportedBy: req.user.id
        }).sort({ createdAt: -1 })

        res.json(reports)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Get All Reports (Admin)
const getAllReports = async (req, res) => {
    try {
        const reports = await Report.find()
            .populate('reportedBy', 'name email')
            .sort({ createdAt: -1 })

        res.json(reports)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const getDashboardStats = async (req, res) => {
    try {
        const totalReports = await Report.countDocuments()

        const reportedCount = await Report.countDocuments({
            status: 'Reported'
        })

        const inProgressCount = await Report.countDocuments({
            status: 'In Progress'
        })

        const collectedCount = await Report.countDocuments({
            status: 'Collected'
        })

        const totalUsers = await User.countDocuments({
            role: 'user'
        })

        res.json({
            totalReports,
            reportedCount,
            inProgressCount,
            collectedCount,
            totalUsers
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


// User - Update Own Report
const updateMyReport = async (req, res) => {
    try {
        const { area, landmark, description, wasteType } = req.body

        if (!area || !landmark || !description || !wasteType) {
            return res.status(400).json({
                message: 'Please fill all fields'
            })
        }

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid report ID'
            })
        }

        const report = await Report.findOne({
            _id: req.params.id,
            reportedBy: req.user.id
        })

        if (!report) {
            return res.status(404).json({
                message: 'Report not found'
            })
        }

        if (report.status !== 'Reported') {
            return res.status(403).json({
                message: 'You can edit only Reported status reports'
            })
        }

        report.area = area
        report.landmark = landmark
        report.description = description
        report.wasteType = wasteType

        await report.save()

        res.json({
            message: 'Report updated successfully',
            report
        })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Admin - Update Report Status
const updateReportStatus = async (req, res) => {
    try {
        const { status } = req.body
        const allowedStatus = ['Reported', 'In Progress', 'Collected']

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({ message: 'Invalid report status' })
        }

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid report ID' })
        }

        const report = await Report.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        )

        if (!report) {
            return res.status(404).json({ message: 'Report not found' })
        }

        res.json({
            message: 'Report status updated successfully',
            report
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Delete Report
const deleteReport = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid report ID' })
        }

        const report = await Report.findById(req.params.id)

        if (!report) {
            return res.status(404).json({ message: 'Report not found' })
        }

        // Normal user can delete only their own Reported reports
        if (req.user.role !== 'admin') {
            if (report.reportedBy.toString() !== req.user.id) {
                return res.status(403).json({ message: 'You can delete only your own reports' })
            }

            if (report.status !== 'Reported') {
                return res.status(403).json({ message: 'You can delete only Reported status reports' })
            }
        }

        await Report.findByIdAndDelete(req.params.id)

        res.json({ message: 'Report deleted successfully' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

module.exports = {
    createReport,
    getMyReports,
    getAllReports,
    updateReportStatus,
    deleteReport,
    updateMyReport,
    getDashboardStats
}
