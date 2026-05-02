import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import { Server } from 'socket.io';
import routes from './routes/index.js';
import { connectDB } from './config/db.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import { initSockets } from './sockets/index.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());
app.use(apiLimiter);
app.use('/api', routes);

app.get('/health', (_, res) => res.json({ ok: true }));

initSockets(io);
connectDB().then(() => {
  server.listen(process.env.PORT || 5000, () => console.log('Server started'));
});
