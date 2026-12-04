import 'dotenv/config';
import app from './src/app';
import { prisma } from './src/db/prisma';

const port = Number(process.env.PORT ?? 5000);

const startServer = async (): Promise<void> => {
  await prisma.$connect();
  const server = app.listen(port, () => console.log(`Servidor ControlLabs corriendo en http://localhost:${port}`));
  let shuttingDown = false;
  const shutdown = (signal: string): void => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.info(`Señal ${signal}: cerrando servidor y conexión a PostgreSQL.`);
    server.close((error) => {
      if (error) process.exitCode = 1;
      void prisma.$disconnect();
    });
  };
  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
};

void startServer().catch((error: unknown) => {
  console.error('No se pudo iniciar ControlLabs o conectar con PostgreSQL. Revisa PGHOST, PGPORT, PGDATABASE, PGUSER y PGPASSWORD.');
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
  void prisma.$disconnect();
});
