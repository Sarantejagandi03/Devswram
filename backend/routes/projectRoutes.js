const express = require('express');
const projectController = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.use(protect);

// Project CRUD
router.post('/', projectController.createProject);
router.get('/', projectController.getProjects);
router.get('/:projectId', projectController.getProject);
router.get('/:projectId/details', projectController.getProjectDetails);
router.put('/:projectId', projectController.updateProject);
router.delete('/:projectId', projectController.deleteProject);

// Development Workflow
router.post('/:projectId/start-development', projectController.startDevelopment);
router.post('/:projectId/complete', projectController.completeProject);

module.exports = router;
