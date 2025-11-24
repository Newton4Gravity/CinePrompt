import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface SavedPrompt {
  id: string;
  name: string;
  timestamp: number;
  masterPrompt: string;
  variantA: string;
  variantB: string;
  variantC: string;
  variantD: string;
}

interface SavedPromptsContextType {
  savedPrompts: SavedPrompt[];
  savePrompt: (prompt: Omit<SavedPrompt, "id" | "timestamp">) => Promise<void>;
  deletePrompt: (id: string) => Promise<void>;
  updatePromptName: (id: string, newName: string) => Promise<void>;
  loadPrompts: () => Promise<void>;
}

const SavedPromptsContext = createContext<SavedPromptsContextType | undefined>(
  undefined
);

const STORAGE_KEY = "@cineprompt_saved_prompts";

export function SavedPromptsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);

  const loadPrompts = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSavedPrompts(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load saved prompts:", error);
    }
  };

  useEffect(() => {
    loadPrompts();
  }, []);

  const savePrompt = async (
    prompt: Omit<SavedPrompt, "id" | "timestamp">
  ) => {
    const newPrompt: SavedPrompt = {
      ...prompt,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    const updated = [newPrompt, ...savedPrompts];
    setSavedPrompts(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to save prompt:", error);
    }
  };

  const deletePrompt = async (id: string) => {
    const updated = savedPrompts.filter((p) => p.id !== id);
    setSavedPrompts(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to delete prompt:", error);
    }
  };

  const updatePromptName = async (id: string, newName: string) => {
    const updated = savedPrompts.map((p) =>
      p.id === id ? { ...p, name: newName } : p
    );
    setSavedPrompts(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to update prompt name:", error);
    }
  };

  return (
    <SavedPromptsContext.Provider
      value={{
        savedPrompts,
        savePrompt,
        deletePrompt,
        updatePromptName,
        loadPrompts,
      }}
    >
      {children}
    </SavedPromptsContext.Provider>
  );
}

export function useSavedPrompts() {
  const context = useContext(SavedPromptsContext);
  if (!context) {
    throw new Error(
      "useSavedPrompts must be used within SavedPromptsProvider"
    );
  }
  return context;
}
