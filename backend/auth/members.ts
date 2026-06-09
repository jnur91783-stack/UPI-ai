import { api } from "encore.dev/api";
import { db } from "./db";

interface Member {
  id: number;
  username: string;
  isAdmin: boolean;
  createdAt: string;
}

interface MembersResponse {
  members: Member[];
}

export const members = api<void, MembersResponse>(
  { expose: true, method: "GET", path: "/auth/members" },
  async () => {
    const rows = db.query<{
      id: number;
      username: string;
      is_admin: boolean;
      created_at: Date;
    }>`
      SELECT id, username, is_admin, created_at
      FROM users
      ORDER BY created_at DESC
    `;

    const result: Member[] = [];
    for await (const row of rows) {
      result.push({
        id: row.id,
        username: row.username,
        isAdmin: row.is_admin,
        createdAt: row.created_at.toISOString(),
      });
    }

    return { members: result };
  }
);
