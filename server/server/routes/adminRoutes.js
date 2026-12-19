
const express = require('express')
const router = express.Router()

const {
    getAllReports,
    updateReportStatus,
    deleteReport,
    getDashboardStats
} = require('../controllers/reportController')

const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')

// Admin Dashboard Statistics
router.get(
    '/stats',
    authMiddleware,
    adminMiddleware,
    getDashboardStats
)

// Admin - View All Reports
router.get(
    '/reports',
    authMiddleware,
    adminMiddleware,
    getAllReports
)

// Admin - Update Report Status
router.patch(
    '/reports/:id/status',
    authMiddleware,
    adminMiddleware,
    updateReportStatus
)

// Admin - Delete Report
router.delete(
    '/reports/:id',
    authMiddleware,
    adminMiddleware,
    deleteReport
)

module.exports = router
