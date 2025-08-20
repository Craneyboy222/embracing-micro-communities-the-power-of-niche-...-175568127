import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  res.setHeader('Allow', ['GET']);
  res.status(405).end(`Method ${method} not allowed`);
}