import type { CoreMessage } from 'ai';

export { cn } from "cn"

export function getCurrentYear(): number {
  return new Date().getFullYear()
}

export function errorHandler(error: unknown): string {
  if (error == null) {
    return 'unknown error';
  }
  if (typeof error === 'string') {
    return error;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return JSON.stringify(error);
}

export function getMostRecentUserMessage(messages: Array<CoreMessage>) {
  const userMessages = messages.filter((message) => message.role === 'user');
  return userMessages.at(-1);
}
