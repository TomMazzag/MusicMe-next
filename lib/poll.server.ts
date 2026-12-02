import 'server-only';

import { GetPollByIdResponse } from '@MusicMe/types/Poll';
import { BACKEND_URL_SERVER } from './util';

export async function getPoll(pollId: string): Promise<GetPollByIdResponse | null> {
  const response = await fetch(`${BACKEND_URL_SERVER}/polls/${pollId}`, {
    method: 'GET',
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch poll, status code: ${response.status}`);
  }

  return response.json();
}
