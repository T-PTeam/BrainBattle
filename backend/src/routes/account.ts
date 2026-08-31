import { Router } from 'express';
import { pool } from '../db/client';
import { requireAuth, type AuthRequest } from '../middleware/auth';

const router = Router();

router.delete('/account', requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  try {
    await pool.query(
      'UPDATE users SET deleted_at = NOW() WHERE id = $1 AND deleted_at IS NULL',
      [userId],
    );
    res.json({ deleted: true });
  } catch {
    res.status(500).json({ error: 'serverError' });
  }
});

router.get('/me', requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  try {
    const result = await pool.query(
      'SELECT id, login, nickname, created_at FROM users WHERE id = $1 AND deleted_at IS NULL',
      [userId],
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'notFound' });
      return;
    }
    res.json(result.rows[0]);
  } catch {
    res.status(500).json({ error: 'serverError' });
  }
});

export default router;
