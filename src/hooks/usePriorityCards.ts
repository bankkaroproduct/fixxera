"use client";
import { useEffect, useState } from "react";
import { cardService } from "@/services/cardService";
import { openCards } from "@/lib/homeCards";

/**
 * Homepage cards. Uses the server-preloaded list when there is one, otherwise loads the feed in the browser.
 * null = loading, [] = failed or empty.
 */
export function usePriorityCards(preloaded: any[] | null): any[] | null {
  const [cards, setCards] = useState<any[] | null>(preloaded);

  useEffect(() => {
    if (preloaded) return;
    let active = true;
    cardService
      .getPriorityCards()
      .then((all) => active && setCards(openCards(all)))
      .catch(() => active && setCards([]));
    return () => {
      active = false;
    };
  }, [preloaded]);

  return cards;
}
