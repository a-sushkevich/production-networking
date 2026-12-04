import axios, { AxiosInstance } from 'axios';
import { ResilientHttpModuleOptions } from './resilient-http.types.js';
import { createPooledAgents } from './agents.js';

export function createAxiosInstance(
  options: ResilientHttpModuleOptions,
): AxiosInstance {
  const { httpAgent, httpsAgent } = createPooledAgents(options.keepAlive);

  const instance = axios.create({
    baseURL: options.baseUrl,
    timeout: options.timeoutMs ?? 10_000,
    headers: options.headers,
    httpAgent,
    httpsAgent,
  });

  return instance;
}
