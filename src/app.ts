import express from 'express';
import "./routes";

const app = express();

app.use(express.json());
app.use('/api', require('./routes'));

export default app;