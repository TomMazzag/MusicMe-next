import 'server-only';

import { GetPollByIdResponse, GetPollsResponse } from '@MusicMe/types/Poll';
import { cookies } from 'next/headers';
import { BACKEND_URL_SERVER } from './util';

export async function getPolls(limit = 5, page = 1): Promise<GetPollsResponse> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  const response = await fetch(`${BACKEND_URL_SERVER}/polls?${params}`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch polls, status code: ${response.status}`);
  }

  return response.json();
}

export async function getPoll(pollId: string): Promise<GetPollByIdResponse | null> {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.getAll().map((c) => `${c.name}=${c.value}`).join('; ');

  const response = await fetch(`${BACKEND_URL_SERVER}/polls/${pollId}`, {
    method: 'GET',
    headers: cookieHeader ? { cookie: cookieHeader } : {},
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch poll, status code: ${response.status}`);
  }

  return response.json();
}
