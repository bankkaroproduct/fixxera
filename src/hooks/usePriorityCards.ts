"use client";
import { useEffect, useState } from "react";
import { cardService } from "@/services/cardService";
import { isApplyDisabled } from "@/utils/cardStatus";

/** Cards open for applications, in the partner feed's priority order. null = loading, [] = failed or empty. */
export function usePriorityCards(): any[] | null {
  const [cards, setCards] = useState<any[] | null>(null);

  useEffect(() => {
    let active = true;
    cardService
      .getPriorityCards()
      .then((all) => active && setCards(all.filter((c) => c?.name && c?.seo_card_alias && !isApplyDisabled(c))))
      .catch(() => active && setCards([]));
    return () => {
      active = false;
    };
  }, []);

  return cards;
}
