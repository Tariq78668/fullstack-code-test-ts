import type { ServiceResult, UserModel } from './user.model';

const USERS_URL = 'https://reqres.in/api/users';

export async function fetchUsers(page: number, signal: AbortSignal): Promise<ServiceResult<UserModel[]>> {
  const response = await fetch(`${USERS_URL}?page=${page}`, { signal });
  if (!response.ok) {
    throw new Error(`The user service answered with status ${response.status}`);
  }
  return response.json();
}
