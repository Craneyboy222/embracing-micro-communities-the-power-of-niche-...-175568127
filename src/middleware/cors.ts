import cors from 'cors';

export const corsOptions = {
  origin: 'https://yourdomain.com',
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE']
};

export const configureCORS = cors(corsOptions);