export type Role = "user" | "assistant";

export interface Message {
  id: string;
  content: string;
  role: Role;
  createdAt: Date;
}