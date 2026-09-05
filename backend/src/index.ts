import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth';
import accountRoutes from './routes/account';
import purchaseRoutes from './routes/purchases';
import matchmakingRoutes from './routes/matchmaking';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);

const corsOrigins = [
  'http://localhost:5173',
  'http://localhost:4173',
  'capacitor://localhost',
  'ionic://localhost',
  'https://brainbattle.cashnova.website',
  ...(process.env.CORS_ORIGINS?.split(',').map((o) => o.trim()) ?? []).filter(
    Boolean,
  ),
];

app.use(
  cors({
    origin: corsOrigins,
    credentials: true,
  }),
);

app.use(express.json({ limit: '64kb' }));

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });
const purchaseLimiter = rateLimit({ windowMs: 60 * 1000, max: 10 });
const matchmakingLimiter = rateLimit({ windowMs: 60 * 1000, max: 120 });

app.use('/api/v1', authLimiter, authRoutes);
app.use('/api/v1', accountRoutes);
app.use('/api/v1', purchaseLimiter, purchaseRoutes);
app.use('/api/v1', matchmakingLimiter, matchmakingRoutes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`BrainBattle API listening on port ${PORT}`);
});
