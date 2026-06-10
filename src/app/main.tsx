import { render } from "preact";
import "./app.css";
import Home from "./routes/home";

render(<Home />, document.getElementById("app")!);
