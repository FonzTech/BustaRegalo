import { Region, useAppState } from "../context/AppState";
import { useNavigation } from "../context/NavigationContext";

const REGION_OPTIONS: { value: Region; label: string }[] = [
  { value: Region.NORD,   label: "Nord"   },
  { value: Region.CENTRO, label: "Centro" },
  { value: Region.SUD,    label: "Sud"    },
];

export default function RegionalSelectionScreen() {
  const { setSelectedRegion } = useAppState();
  const { navigate } = useNavigation();

  function handleSelect(region: Region) {
    setSelectedRegion(region);
    navigate("PAGE_5");
  }

  return (
    <div className="regional-selection-screen">
      <h1 className="regional-selection-title">Dove vivi?</h1>
      <div className="regional-selection-choices">
        {REGION_OPTIONS.map(({ value, label }) => (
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
