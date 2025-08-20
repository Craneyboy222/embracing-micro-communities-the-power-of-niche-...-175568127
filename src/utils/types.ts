type User = {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  profileData: Record<string, unknown>;
};

type Community = {
  id: number;
  name: string;
  description?: string;
  creatorId: number;
  createdAt: Date;
};

export type { User, Community };