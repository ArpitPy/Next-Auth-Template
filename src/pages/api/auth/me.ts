import type { NextApiRequest, NextApiResponse } from 'next';
const cookie = require('cookie');

import prisma from '../../../lib/prisma';
import { verifyToken } from '../../../lib/jwt';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const cookies = req.headers.cookie ? cookie.parse(req.headers.cookie) : {};
    const token = cookies.token;
    if (!token) return res.status(200).json({ user: null });

    const payload: any = verifyToken(token);
    if (!payload) return res.status(200).json({ user: null });

    const user = await prisma.user.findUnique({
      where: { id: payload.id },
      select: { id: true, email: true, name: true, createdAt: true },
    });

    return res.status(200).json({ user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ user: null });
  }
}
