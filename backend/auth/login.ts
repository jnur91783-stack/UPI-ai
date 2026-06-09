import { api, APIError } from "encore.dev/api";
import { db } from "./db";
import bcrypt from "bcryptjs";

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  id: number;
  username: string;
  isAdmin: boolean;
  token: string;
}

export const login = api<LoginRequest, LoginResponse>(
  { expose: true, method: "POST", path: "/auth/login" },
  async ({ username, password }) => {
    if (!username || !password) {
      throw APIError.invalidArgument("Username and password are required");
    }

    const row = await db.queryRow<{
      id: number;
      username: string;
      password_hash: string;
      is_admin: boolean;
    }>`
      SELECT id, username, password_hash, is_admin
      FROM users
      WHERE username = ${username.trim().toLowerCase()}
    `;

    if (!row) {
      throw APIError.unauthenticated("Invalid username or password");
    }

    const valid = await bcrypt.compare(password, row.password_hash);
    if (!valid) {
      throw APIError.unauthenticated("Invalid username or password");
    }

    const token = Buffer.from(`${row.username}:${row.id}:${Date.now()}`).toString("base64");

    return { id: row.id, username: row.username, isAdmin: row.is_admin, token };
  }
);
