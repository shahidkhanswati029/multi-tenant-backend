import bcrypt from 'bcryptjs'
export const hashPassword = (raw: string) => bcrypt.hash(raw, 10)
export const comparePassword = (raw: string, hashed: string) =>
bcrypt.compare(raw, hashed)
