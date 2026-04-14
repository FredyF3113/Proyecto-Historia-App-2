import { Lesson, Challenge, User } from '../types';

export const api = {
  async getLessons(): Promise<Lesson[]> {
    const response = await fetch('/api/lessons');
    if (!response.ok) throw new Error('Failed to fetch lessons');
    return response.json();
  },

  async getChallenges(): Promise<Challenge[]> {
    const response = await fetch('/api/challenges');
    if (!response.ok) throw new Error('Failed to fetch challenges');
    return response.json();
  },

  async getChallengeById(id: string): Promise<Challenge> {
    const response = await fetch(`/api/challenges/${id}`);
    if (!response.ok) throw new Error('Failed to fetch challenge');
    return response.json();
  },

  async saveProgress(userId: string, data: any): Promise<void> {
    const response = await fetch('/api/save-progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, ...data }),
    });
    if (!response.ok) throw new Error('Failed to save progress');
  },

  async login(email: string): Promise<User> {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Login failed');
    }
    return response.json();
  }
};
