import express from 'express';
import cors from 'cors';
import yearsRouter from './routes/years.js';
import coursesRouter from './routes/courses.js';

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));

app.get('/', (_req, res) => res.json({ ok: true }));
app.use('/years', yearsRouter);
app.use('/courses', coursesRouter);

const port = process.env.PORT || 8080;
app.listen(port, () => console.log('API listening on ' + port));
