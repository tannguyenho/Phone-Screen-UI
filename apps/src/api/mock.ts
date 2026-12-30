import { demo } from '@/stores/demo';

export class ApiError extends Error {
  constructor(readonly code: 'SERVER_ERROR' | 'OFFLINE' | 'NOT_FOUND') {
    super(code);
  }
}

/**
 * Trả dữ liệu mẫu như một lời gọi mạng, theo kịch bản ?net= (src/stores/demo.ts).
 * `empty` là thứ trả về khi hệ thống không có gì: truyền vào ở mọi lời gọi trả danh sách.
 */
export async function respond<T>(data: T, empty?: T): Promise<T> {
  await new Promise((done) => setTimeout(done, demo.net === 'slow' ? 6000 : 250));
  if (demo.net === 'error') throw new ApiError('SERVER_ERROR');
  if (demo.net === 'offline') throw new ApiError('OFFLINE');
  return demo.net === 'empty' && empty !== undefined ? empty : data;
}
