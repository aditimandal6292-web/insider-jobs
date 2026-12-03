import express from 'express'
import { ChangeJobApplicationStatus, changeVisiblity, getCompanyData, getCompanyJobApplicants, getCompanyPostedJobs, loginCompany, postJob, registerCompany } from '../controllers/companyController.js'
import upload from '../config/multer.js'
import { protectCompany } from '../middleware/companyAuth.js'

const router = express.Router()

// Register a company
router.post('/register',upload.single('image'), registerCompany)

// Company login
router.post('/login',loginCompany)

// Get company data
router.get('/company', protectCompany, getCompanyData)

// Get postJob
router.post('/post-job', protectCompany, postJob)

// Get Applicants Data of Company
router.get('/applicants',getCompanyJobApplicants)

// Get company Job List
router.get('/list-jobs', protectCompany, getCompanyPostedJobs)

// Change Application Status
router.post('/change-status',ChangeJobApplicationStatus)

// Change Application visibility
router.post('/change-visibility', changeVisiblity)

export default router
