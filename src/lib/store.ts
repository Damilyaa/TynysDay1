
"use client"

import { useState, useEffect } from 'react';
import { UserProfile, SymptomLog, PlanType, Language } from './types';

const USER_STORAGE_KEY = 'breatheeasy_user_v1';
const SYMPTOMS_STORAGE_KEY = 'breatheeasy_symptoms_v1';

export function useAppStore() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [symptoms, setSymptoms] = useState<SymptomLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem(USER_STORAGE_KEY);
    const storedSymptoms = localStorage.getItem(SYMPTOMS_STORAGE_KEY);
    
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedSymptoms) setSymptoms(JSON.parse(storedSymptoms));
    
    setIsLoading(false);
  }, []);

  const saveUser = (u: UserProfile) => {
    setUser(u);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(u));
  };

  const setLanguage = (lang: Language) => {
    if (!user) return;
    const updated = { ...user, language: lang };
    saveUser(updated);
  };

  const saveSymptoms = (s: SymptomLog[]) => {
    setSymptoms(s);
    localStorage.setItem(SYMPTOMS_STORAGE_KEY, JSON.stringify(s));
  };

  const addSymptom = (s: SymptomLog) => {
    const updated = [...symptoms, s];
    saveSymptoms(updated);
  };

  const upgradePlan = (plan: PlanType) => {
    if (!user) return;
    const updated = { ...user, plan };
    saveUser(updated);
  };

  const deleteAccount = () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(SYMPTOMS_STORAGE_KEY);
    setUser(null);
    setSymptoms([]);
  };

  return { 
    user, 
    symptoms, 
    saveUser, 
    addSymptom, 
    upgradePlan, 
    isLoading, 
    deleteAccount,
    setLanguage 
  };
}
