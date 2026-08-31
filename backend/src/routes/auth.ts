import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { pool } from '../db/client';

const router = Router();
const SALT_ROUNDS = 12;

router.post('/register', async (req, res) => {
  const { login, password, nickname } = req.body as {
    login?: string;
    password?: string;
    nickname?: string;
  };

  if (typeof login !== 'string' || login.trim().length < 3) {
    res.status(400).json({ error: 'loginTooShort' });
    return;
  }
  if (typeof password !== 'string' || password.length < 4) {
    res.status(400).json({ error: 'passwordTooShort' });
    return;
  }

  const cleanLogin = login.trim().slice(0, 32);
  const cleanNickname =
    typeof nickname === 'string' ? nickname.trim().slice(0, 16) : null;

  try {
    const existing = await pool.query(
      'SELECT id FROM users WHERE login = $1 AND deleted_at IS NULL',
      [cleanLogin],
    );
    if (existing.rows.length > 0) {
      res.status(409).json({ error: 'loginTaken' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const result = await pool.query(
      'INSERT INTO users (login, password_hash, nickname) VALUES ($1, $2, $3) RETURNING id',
      [cleanLogin, passwordHash, cleanNickname],
    );
    const userId: number = result.rows[0].id;
    const token = jwt.sign({ userId }, process.env.JWT_SECRET as string, {
      expiresIn: '90d',
    });
    res
      .status(201)
      .json({ token, userId, login: cleanLogin, nickname: cleanNickname });
  } catch {
    res.status(500).json({ error: 'serverError' });
  }
});

router.post('/login', async (req, res) => {
  const { login, password } = req.body as {
    login?: string;
    password?: string;
  };

  if (typeof login !== 'string' || typeof password !== 'string') {
    res.status(400).json({ error: 'badRequest' });
    return;
  }

  try {
    const result = await pool.query(
      'SELECT id, password_hash, nickname FROM users WHERE login = $1 AND deleted_at IS NULL',
      [login.trim()],
    );
    if (result.rows.length === 0) {
      res.status(401).json({ error: 'invalidCredentials' });
      return;
    }

    const user = result.rows[0] as {
      id: number;
      password_hash: string;
      nickname: string | null;
    };
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      res.status(401).json({ error: 'invalidCredentials' });
      return;
    }

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET as string,
      {
        expiresIn: '90d',
      },
    );
    res.json({
      token,
      userId: user.id,
      login: login.trim(),
      nickname: user.nickname,
    });
  } catch {
    res.status(500).json({ error: 'serverError' });
  }
});

export default router;
