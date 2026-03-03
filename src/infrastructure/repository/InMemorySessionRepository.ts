import { SessionRepository } from "@/domain/repositories/SessionRepository";
import { Session } from "@/domain/entities/Session";

export class InMemorySessionRepository implements SessionRepository {
  private sessions: Session[] = [];

  async getAll() {
    return this.sessions;
  }

  async getById(id: string) {
    return this.sessions.find((s) => s.id === id) || null;
  }

  async save(session: Session) {
    const index = this.sessions.findIndex((s) => s.id === session.id);
    if (index >= 0) {
      this.sessions[index] = session;
    } else {
      this.sessions.push(session);
    }
  }
}