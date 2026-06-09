import { useAppState } from "../context/AppState";
import { useNavigation } from "../context/NavigationContext";

export default function BackButton() {
  const { currentPage } = useAppState();
  const { goBack } = useNavigation();

  if (currentPage === "PAGE_1") return null;

  return (
    <button className="back-button" onClick={goBack}>
      &lt; Torna indietro
    </button>
  );
}
