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
  isFavorite?: boolean;
}

interface SavedPromptsContextType {
  savedPrompts: SavedPrompt[];
  savePrompt: (prompt: Omit<SavedPrompt, "id" | "timestamp">) => Promise<void>;
  deletePrompt: (id: string) => Promise<void>;
  updatePromptName: (id: string, newName: string) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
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
        const parsed = JSON.parse(stored);
        if (!Array.isArray(parsed)) {
          console.error("Corrupted storage data, resetting to empty array");
          setSavedPrompts([]);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([]));
          return;
        }
        const migrated = parsed.map((prompt) => ({
          ...prompt,
          isFavorite: prompt.isFavorite ?? false,
          name: prompt.name || "Untitled Prompt",
        }));
        setSavedPrompts(migrated);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      }
    } catch (error) {
      console.error("Failed to load saved prompts:", error);
      setSavedPrompts([]);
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
      isFavorite: prompt.isFavorite ?? false,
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

  const toggleFavorite = async (id: string) => {
    const updated = savedPrompts.map((p) =>
      p.id === id ? { ...p, isFavorite: !(p.isFavorite ?? false) } : p
    );
    setSavedPrompts(updated);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to toggle favorite:", error);
    }
  };

  return (
    <SavedPromptsContext.Provider
      value={{
        savedPrompts,
        savePrompt,
        deletePrompt,
        updatePromptName,
        toggleFavorite,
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
