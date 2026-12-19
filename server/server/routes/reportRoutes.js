
const express = require('express')
const router = express.Router()

const {
    createReport,
    getMyReports,
    getAllReports,
    updateMyReport,
    deleteReport
} = require('../controllers/reportController')

const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')

// User - Create Report
router.post('/', authMiddleware, createReport)

// User - View Own Reports
router.get('/my', authMiddleware, getMyReports)

// User - Edit Own Report
router.put('/:id', authMiddleware, updateMyReport)

// User - Delete Own Report
router.delete('/:id', authMiddleware, deleteReport)

// Admin - View All Reports
router.get('/', authMiddleware, adminMiddleware, getAllReports)

module.exports = router
