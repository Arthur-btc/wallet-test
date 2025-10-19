import { createContext, ReactNode, useContext, useEffect, useState } from "react";


import { Card } from "../dto/card";
import { api } from "../services/api";
import { generateUUID } from "@utils/generate-uuid";


interface CardsContextProps {
  loading: boolean;
  cards: Card[];
  save: (card: Card) => Promise<void>;
  fetchCards: () => Promise<void>;
}

const CardsContext = createContext<CardsContextProps | undefined>(undefined);

export function CardsProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState<boolean>(false);

  const [cards, setCards] = useState<Card[]>([]);

  async function fetchCards() {
    setLoading(true);
    try {
      const response = await api.get("/cards");
      setCards(response.data);
    } catch (error) {
      console.error("Failed to fetch cards --> ", error);
    } finally {
      setLoading(false)
    }
  }

  async function save(card: Card) {
    try {
      setLoading(true);


      delete card?.cvv

      const response = await api.post("/cards", {
        ...card,
        id: generateUUID()
      });

      setCards([...cards, response.data]);

    } catch (error) {
      console.error("Failed to save card", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCards()
  }, [])


  return (
    <CardsContext.Provider
      value={{ loading, cards, save, fetchCards }}
    >
      {children}
    </CardsContext.Provider>
  );
}

export function useCards() {
  const context = useContext(CardsContext);

  return context;
}
