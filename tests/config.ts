import rawConfig from './config.json' with { type: 'json' };

export type AppConfig = {
  baseUrl: string;
  credentials: {
    email: string;
    password: string;
  };
  sections: {
    webApplication: string;
    mobileApplication: string;
  };
  columns: {
    todo: string;
    inProgress: string;
    done: string;
  };
  timeouts: {
    test: number;
    expect: number;
    action: number;
    navigation: number;
  };
};

export const config = rawConfig as AppConfig;
