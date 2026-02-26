import { Router } from 'express';
import {
  createIncident,
  getMyIncidents,
  getAllIncidents,
  updateIncidentStatus,
  deleteIncident,
  getIncidentStats,
} from '../controllers/incidentController';
import { verifyToken, verifyAdmin } from '../middleware/auth';

const router = Router();

// User routes
router.post('/incidents', verifyToken, createIncident);
router.get('/incidents/my', verifyToken, getMyIncidents);

// Admin routes
router.get('/incidents', verifyToken, verifyAdmin, getAllIncidents);
router.put('/incidents/:id', verifyToken, verifyAdmin, updateIncidentStatus);
router.delete('/incidents/:id', verifyToken, verifyAdmin, deleteIncident);
router.get('/incidents/stats', verifyToken, verifyAdmin, getIncidentStats);

export default router;
