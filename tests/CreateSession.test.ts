import { InMemorySessionRepository } from '@/infrastructure/repository/InMemorySessionRepository';
import { CreateSession } from '@/application/usecases/CreateSession';

test('should create session successfully', async () => {
  const repo = new InMemorySessionRepository();
  
  // fake id
  const fakeId = () => 'test-id-123';
  const usecase = new CreateSession(repo, fakeId);

  const session = await usecase.execute('Test Session');

  expect(session.id).toBeDefined();
  expect(session.title).toBe('Test Session');
});
