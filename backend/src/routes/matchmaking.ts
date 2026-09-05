import { Router } from 'express';
import {
  getPresence,
  joinQueue,
  leaveQueue,
  pollQueue,
} from '../matchmaking/queue';

const router = Router();

router.get('/matchmaking/presence', (_req, res) => {
  res.json(getPresence());
});

router.post('/matchmaking/join', (req, res) => {
  const body = req.body ?? {};
  const playerId = String(body.playerId ?? '').trim();
  const name = String(body.name ?? '').trim();
  const skinId = String(body.skinId ?? 'novice').trim() || 'novice';
  const level = Number(body.level ?? 1);
  const rating = Number(body.rating ?? 1000);
  const mode = String(body.mode ?? 'quick').trim() || 'quick';

  if (!playerId || playerId.length < 2 || !name || name.length < 1) {
    res.status(400).json({ error: 'invalidPlayer' });
    return;
  }

  const result = joinQueue({
    playerId,
    name,
    skinId,
    level,
    rating,
    mode,
  });
  res.json(result);
});

router.post('/matchmaking/leave', (req, res) => {
  const ticketId = String(req.body?.ticketId ?? '').trim();
  if (ticketId) leaveQueue(ticketId);
  res.json({ ok: true });
});

router.get('/matchmaking/poll', (req, res) => {
  const ticketId = String(req.query.ticketId ?? '').trim();
  if (!ticketId) {
    res.status(400).json({ error: 'missingTicket' });
    return;
  }
  res.json(pollQueue(ticketId));
});

export default router;
