import { Request, Response } from 'express';
import { pool } from '../config/db';
import { AuthRequest } from '../middleware/auth';

export const createIncident = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description } = req.body;
    const userId = req.user?.id;

    if (!title || !description) {
      res.status(400).json({ message: 'Title and description are required.' });
      return;
    }

    const result = await pool.query(
      'INSERT INTO incidents (title, description, status, created_by) VALUES ($1, $2, $3, $4) RETURNING *',
      [title, description, 'Open', userId]
    );

    res.status(201).json({
      message: 'Incident created successfully.',
      incident: result.rows[0],
    });
  } catch (error) {
    console.error('Create incident error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

export const getMyIncidents = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;

    const result = await pool.query(
      `SELECT i.*, u.name as creator_name, a.name as assignee_name
       FROM incidents i
       LEFT JOIN users u ON i.created_by = u.id
       LEFT JOIN users a ON i.assigned_to = a.id
       WHERE i.created_by = $1
       ORDER BY i.created_at DESC`,
      [userId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get incidents error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

export const getAllIncidents = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      `SELECT i.*, u.name as creator_name, a.name as assignee_name
       FROM incidents i
       LEFT JOIN users u ON i.created_by = u.id
       LEFT JOIN users a ON i.assigned_to = a.id
       ORDER BY i.created_at DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Get all incidents error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

export const updateIncidentStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status, assigned_to } = req.body;

    const updates: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    if (status) {
      updates.push(`status = $${paramIndex++}`);
      values.push(status);
    }

    if (assigned_to !== undefined) {
      updates.push(`assigned_to = $${paramIndex++}`);
      values.push(assigned_to);
    }

    if (updates.length === 0) {
      res.status(400).json({ message: 'No fields to update.' });
      return;
    }

    values.push(id);

    const result = await pool.query(
      `UPDATE incidents SET ${updates.join(', ')} WHERE id = $${paramIndex} RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      res.status(404).json({ message: 'Incident not found.' });
      return;
    }

    res.json({
      message: 'Incident updated successfully.',
      incident: result.rows[0],
    });
  } catch (error) {
    console.error('Update incident error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

export const deleteIncident = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query('DELETE FROM incidents WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      res.status(404).json({ message: 'Incident not found.' });
      return;
    }

    res.json({ message: 'Incident deleted successfully.' });
  } catch (error) {
    console.error('Delete incident error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

export const getIncidentStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total,
        COUNT(CASE WHEN status = 'Open' THEN 1 END) as open,
        COUNT(CASE WHEN status = 'In Progress' THEN 1 END) as in_progress,
        COUNT(CASE WHEN status = 'Closed' THEN 1 END) as closed
      FROM incidents
    `);

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};
