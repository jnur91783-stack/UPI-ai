import { api, APIError } from "encore.dev/api";
import { db } from "./db";
import bcrypt from "bcryptjs";

interface RegisterRequest {
  username: string;
  password: string;
}

interface RegisterResponse {
  id: number;
  username: string;
  isAdmin: boolean;
}

export const register = api<RegisterRequest, RegisterResponse>(
  { expose: true, method: "POST", path: "/auth/register" },
  async ({ username, password }) => {
    if (!username || username.trim().length < 3) {
      throw APIError.invalidArgument("Username must be at least 3 characters");
    }
    if (!password || password.length < 4) {
      throw APIError.invalidArgument("Password must be at least 4 characters");
    }

    const existing = await db.queryRow<{ id: number }>`
      SELECT id FROM users WHERE username = ${username.trim().toLowerCase()}
    `;
    if (existing) {
      throw APIError.alreadyExists("Username already taken");
    }

    const hash = await bcrypt.hash(password, 10);
    const row = await db.queryRow<{ id: number; username: string; is_admin: boolean }>`
      INSERT INTO users (username, password_hash, is_admin)
      VALUES (${username.trim().toLowerCase()}, ${hash}, FALSE)
      RETURNING id, username, is_admin
    `;

    if (!row) throw APIError.internal("Failed to create user");

    return { id: row.id, username: row.username, isAdmin: row.is_admin };
  }
);
