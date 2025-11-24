import { environment } from '@/utilities/configuration/environment';
import { Axios } from 'axios';

export const apiClient = new Axios({
  baseURL: environment.siteUrl,
  headers: {
    'Content-Type': 'application/json'
  }
});

