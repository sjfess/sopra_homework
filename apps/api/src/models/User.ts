import bcrypt from 'bcryptjs';
import { PlatformUser } from "@enterprise-commerce/core/platform/types";
import openDb from '../db/db';

export const createUser = async (user: PlatformUser): Promise<void> => {
  const hashedPassword = await bcrypt.hash(user.password!, 10);
  const db = await openDb();
  await db.run(
    `INSERT INTO users (email, password) VALUES (?, ?)`,
    [user.email, hashedPassword]
  );
  await db.close();
};

export const findUserById = async (id: string): Promise<PlatformUser | null> => {
  const db = await openDb();
  const user = await db.get<PlatformUser>('SELECT * FROM users WHERE id = ?', id);
  await db.close();
  return user || null;
};

export const comparePasswords = async (password: string, hashedPassword: string): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};
