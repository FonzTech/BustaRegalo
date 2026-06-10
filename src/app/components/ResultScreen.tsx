import { useEffect, useState } from "react";
import { EventType, useAppState } from "../context/AppState";
import { useNavigation } from "../context/NavigationContext";
import { calculateGiftAmount } from "../utils/calculateGiftAmount";

const FeedbackChoice = Object.freeze({
  SI: "SI",
  NO: "NO",
});

const PRICE_TIERS = [10, 15, 20, 25, 30, 50, 100] as const;
const MIN_PRICE = 10;

function stepDownPrice(current: number): number {
  if (current > 100) {
    return Math.max(current - 50, MIN_PRICE);
  }
  const idx = (PRICE_TIERS as readonly number[]).indexOf(current);
  if (idx > 0) {
    return PRICE_TIERS[idx - 1];
  }
  return MIN_PRICE;
}

export default function ResultScreen() {
  const { selectedEvent, importanceLevel, selectedRegion } = useAppState();
  const { resetAndGoHome } = useNavigation();

  const [amount, setAmount] = useState<number | null>(() => {
    if (selectedEvent && importanceLevel && selectedRegion) {
      return calculateGiftAmount(selectedEvent, importanceLevel, selectedRegion);
    }
    return null;
  });

  const [overlayVisible, setOverlayVisible] = useState(false);

  useEffect(() => {
    console.log("Busta selections:", { selectedEvent, importanceLevel, selectedRegion });
    const timerId = setTimeout(() => setOverlayVisible(true), 5000);
    return () => clearTimeout(timerId);
  }, []);

  function handleFeedback(choice: string) {
    if (choice === FeedbackChoice.SI) {
      if (amount !== null) {
        setAmount(stepDownPrice(amount));
      }
    } else if (choice === FeedbackChoice.NO) {
      // no mutation
    }
    setOverlayVisible(false);
  }

  let title: string;
  if (selectedEvent === EventType.MATRIMONIO) {
    title = "Ecco quanto dovreste regalare a persona ai festeggiati.";
  } else {
    title = "Ecco quanto dovreste regalare a persona al festeggiato.";
  }

  return (
    <div className="result-screen">
      <h1 className="result-title">{title}</h1>
      <p className="result-amount">{amount !== null ? `${amount} €` : "—"}</p>
      <button className="start-button" onClick={resetAndGoHome}>
        Cominciamo da capo
      </button>

      {overlayVisible && (
        <div className="feedback-overlay">
          <div className="feedback-modal">
            <p className="feedback-modal-title">Credi sia troppo?</p>
            <div className="feedback-modal-buttons">
              <button
                className="feedback-button feedback-button--si"
                onClick={() => handleFeedback(FeedbackChoice.SI)}
              >
                Si
              </button>
              <button
                className="feedback-button feedback-button--no"
                onClick={() => handleFeedback(FeedbackChoice.NO)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
