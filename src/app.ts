import express, { Request, Response } from 'express';
import cors from 'cors';
import apiRoutes from './routes';
import { requestLogger } from './middlewares/logger.middleware';
import { globalErrorHandler } from './middlewares/errorHandler.middleware';

const app = express();
app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get('/api/v1/health', (_req: Request, res: Response) => {
  res.status(200).json({ ok: true, service: 'ControlLabs API' });
});

if (process.env.NODE_ENV !== 'production') {
  app.get('/__test/error', () => { throw new Error('Error de prueba'); });
}

app.use('/api/v1', apiRoutes);
app.use((_req, res) => res.status(404).json({ success: false, error: 'Ruta no encontrada.' }));
app.use(globalErrorHandler);

export default app;
