import { useEffect } from "react";
import { EventType, useAppState } from "../context/AppState";
import { useNavigation } from "../context/NavigationContext";
import { calculateGiftAmount } from "../utils/calculateGiftAmount";

export default function ResultScreen() {
  const { selectedEvent, importanceLevel, selectedRegion } = useAppState();
  const { resetAndGoHome } = useNavigation();

  // Computed synchronously on render (during animation phase 2, before slide-in completes)
  const amount =
    selectedEvent && importanceLevel && selectedRegion
      ? calculateGiftAmount(selectedEvent, importanceLevel, selectedRegion)
      : null;

  useEffect(() => {
    console.log("Busta selections:", { selectedEvent, importanceLevel, selectedRegion });
  }, []);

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
    </div>
  );
}
