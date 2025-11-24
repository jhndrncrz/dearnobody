import { apiClient } from '@/api/client';

import { LetterCreateRequest, LetterResponse } from '@/models/letters';

export const lettersClient = {
  getLetters: async () => {
    return (await apiClient.get('/api/letters')).data as LetterResponse[];
  },

  getLettersByQuery: async (query: string) => {
    return (await apiClient.get(`/api/letters?q=${query}`)).data as LetterResponse[];
  },

  createLetter: async (data: LetterCreateRequest) => {
    return (await apiClient.post('/api/letters', JSON.stringify(data))).data as LetterResponse;
  }
};