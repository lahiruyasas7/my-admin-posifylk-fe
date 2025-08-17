import { Settings, SettingsInput, SettingsOptionsInput } from '@/types';
import { API_ENDPOINTS } from './api-endpoints';
import { crudFactory } from './curd-factory';
import { HttpClient } from '@/data/client/http-client';

const settingsApiUrl = `https://mock.redq.io/api/settings`;

export const settingsClient = {
  ...crudFactory<Settings, any, SettingsOptionsInput>(settingsApiUrl),
  all({ language }: { language: string }) {
    // return HttpClient.get<Settings>(settingsApiUrl, {
    //   language,
    // });
    return Promise.resolve({} as Settings);
  },
  update: ({ ...data }: SettingsInput) => {
    return HttpClient.post<Settings>(settingsApiUrl, { ...data });
  },
};
