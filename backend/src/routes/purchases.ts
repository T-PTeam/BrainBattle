import { Router } from 'express';
import { pool } from '../db/client';
import { requireAuth, type AuthRequest } from '../middleware/auth';

const router = Router();

const PRODUCT_COINS: Record<string, number> = {
  'com.rabin.brainbattle.mobile.coins1000': 1000,
  'com.rabin.brainbattle.mobile.coins5000': 5000,
  'com.rabin.brainbattle.mobile.coins15000': 15000,
  'com.rabin.brainbattle.mobile.coins50000': 50000,
};

router.post('/purchases/verify', requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const { transactionId, productId } = req.body as {
    transactionId?: string;
    productId?: string;
  };

  if (typeof transactionId !== 'string' || typeof productId !== 'string') {
    res.status(400).json({ error: 'badRequest' });
    return;
  }

  const coins = PRODUCT_COINS[productId];
  if (!coins) {
    res.status(400).json({ error: 'unknownProduct' });
    return;
  }

  try {
    const existing = await pool.query(
      'SELECT id FROM iap_transactions WHERE apple_transaction_id = $1',
      [transactionId],
    );
    if (existing.rows.length > 0) {
      res.json({ alreadyProcessed: true, coins: 0 });
      return;
    }

    await pool.query(
      `INSERT INTO iap_transactions
         (user_id, apple_transaction_id, product_id, coins_granted)
       VALUES ($1, $2, $3, $4)`,
      [userId, transactionId, productId, coins],
    );

    res.json({ verified: true, coins });
  } catch {
    res.status(500).json({ error: 'serverError' });
  }
});

export default router;
