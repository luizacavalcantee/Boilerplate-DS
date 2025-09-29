import express, { Express } from 'express';
import cors from 'cors';
import routes from './routes';
import { errorHandler } from './middlewares';

const app: Express = express();

app.use(express.json());
app.use(
  cors({
    origin: 'http://localhost:3000',
  }),
);
app.use(express.urlencoded({ extended: true }));
app.use(routes);

app.use(errorHandler);

export default app;
