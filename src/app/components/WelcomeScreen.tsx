import { useNavigation } from "../context/NavigationContext";

export default function WelcomeScreen() {
  const { navigate } = useNavigation();

  return (
    <div className="welcome-screen">
      <h1 className="welcome-title">Benvenuto in questo calcolatore.</h1>
      <p className="welcome-subtitle">
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        fewf<br/>
        Ti aiutiamo a capire quanto mettere nella busta per il regalo.
      </p>
      <button className="start-button" onClick={() => navigate("PAGE_2")}>
        Cominciamo!
      </button>
    </div>
  );
}
