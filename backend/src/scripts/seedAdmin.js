import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { connectToDatabase } from '../lib/db.js';
import { User } from '../models/User.js';

dotenv.config();

async function run() {
  await connectToDatabase();
  const email = process.env.ADMIN_EMAIL || 'admin@example.com';
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  const name = 'Admin';
  let user = await User.findOne({ email });
  if (!user) {
    user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10), role: 'admin' });
    // eslint-disable-next-line no-console
    console.log('Admin user created:', email);
  } else {
    // eslint-disable-next-line no-console
    console.log('Admin user exists:', email);
  }
  process.exit(0);
}

run().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});


