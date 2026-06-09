import { EventType, ImportanceLevel, useAppState } from "../context/AppState";
import { useNavigation } from "../context/NavigationContext";

const IMPORTANCE_OPTIONS: { value: ImportanceLevel; label: string }[] = [
  { value: ImportanceLevel.MOLTO,      label: "Molto"      },
  { value: ImportanceLevel.ABBASTANZA, label: "Abbastanza" },
  { value: ImportanceLevel.POCO,       label: "Poco"       },
];

export default function ImportanceSelectionScreen() {
  const { selectedEvent, setImportanceLevel } = useAppState();
  const { navigate } = useNavigation();

  let title: string;
  if (selectedEvent === EventType.MATRIMONIO) {
    title = "Quanto sono importanti i festeggiati?";
  } else {
    title = "Quanto é importante il festeggiato?";
  }

  function handleSelect(level: ImportanceLevel) {
    setImportanceLevel(level);
    navigate("PAGE_4");
  }

  return (
    <div className="importance-selection-screen">
      <h1 className="importance-selection-title">{title}</h1>
      <div className="importance-selection-choices">
        {IMPORTANCE_OPTIONS.map(({ value, label }) => (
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
