import { AxiosRequestConfig, Method } from 'axios';
import { AgentOptions as HttpAgentOptions } from 'node:http';
import { AgentOptions as HttpsAgentOptions } from 'node:https';

export interface KeepAliveOptions {
  keepAlive?: boolean;
  keepAliveMsecs?: number;
  maxSockets?: number;
  maxFreeSockets?: number;
  http?: HttpAgentOptions;
  https?: HttpsAgentOptions;
}

export interface RetryOptions {
  retries?: number;
  minDelayMs?: number;
  maxDelayMs?: number;
  retryMethods?: Method[];
  retryStatusCodes?: number[];
}

export interface HttpModuleOptions {
  baseUrl?: string;
  timeoutMs?: number;
  headers?: Record<string, string>;
  keepAlive?: KeepAliveOptions;
  retry?: RetryOptions;
  circuitBreaker?: CircuitBreakerOptions;
  idempotency?: IdempotencyOptions;
}

export interface CircuitBreakerOptions {
  timeoutMs?: number;
  errorThresholdPercentage?: number;
  resetTimeoutMs?: number;
  rollingCountTimeoutMs?: number;
  rollingCountBuckets?: number;
  volumeTreshold?: number;
  name?: string;
}

export type RequestConfig = AxiosRequestConfig & {
  skipCircuitBreaker?: boolean;
};

export interface IdempotencyOptions {
  enabled?: boolean;
  headerName?: string;
  methods?: Method[];
}

export const HTTP_OPTIONS = Symbol('HTTP_OPTIONS');
