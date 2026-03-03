import { SessionRepository } from "@/domain/repositories/SessionRepository";
import { Session } from "@/domain/entities/Session";

export class CreateSession {
  constructor(
    private repo: SessionRepository,
    private idGenerator: () => string
  ) {}

  async execute(title: string) {
    const session: Session = {
      id: this.idGenerator(),
      title,
      messages: [],
      createdAt: new Date(),
    };

    await this.repo.save(session);
    return session;
  }
}