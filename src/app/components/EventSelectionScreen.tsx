import { EventType, useAppState } from "../context/AppState";
import { useNavigation } from "../context/NavigationContext";

const EVENT_OPTIONS: { value: EventType; label: string }[] = [
  { value: EventType.COMPLEANNO, label: "Compleanno" },
  { value: EventType.MATRIMONIO, label: "Matrimonio" },
  { value: EventType.BATTESIMO,  label: "Battesimo"  },
  { value: EventType.ALTRO,      label: "Altro"      },
];

export default function EventSelectionScreen() {
  const { setSelectedEvent } = useAppState();
  const { navigate } = useNavigation();

  function handleSelect(event: EventType) {
    setSelectedEvent(event);
    navigate("PAGE_3");
  }

  return (
    <div className="event-selection-screen">
      <h1 className="event-selection-title">A quale festa parteciperete?</h1>
      <div className="event-selection-choices">
        {EVENT_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            className="event-choice-button"
            onClick={() => handleSelect(value)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
