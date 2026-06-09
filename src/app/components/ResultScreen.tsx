import { useEffect } from "react";
import { EventType, useAppState } from "../context/AppState";
import { useNavigation } from "../context/NavigationContext";

export default function ResultScreen() {
  const { selectedEvent, importanceLevel, selectedRegion } = useAppState();
  const { resetAndGoHome } = useNavigation();

  useEffect(() => {
    console.log("Busta selections:", { selectedEvent, importanceLevel, selectedRegion });
  }, []);

  let title: string;
  if (selectedEvent === EventType.MATRIMONIO) {
    title = "Ecco quanto dovreste regalare ai festeggiati.";
  } else {
    title = "Ecco quanto dovreste regalare al festeggiato.";
  }

  return (
    <div className="result-screen">
      <h1 className="result-title">{title}</h1>
      <p className="result-amount">123 &euro;</p>
      <button className="start-button" onClick={resetAndGoHome}>
        Cominciamo da capo
      </button>
    </div>
  );
}
