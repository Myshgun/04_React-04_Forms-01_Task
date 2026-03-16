import "./App.css";
import { Signup, Signin } from "./components";

function App() {
	return (
		<div className="App">
			<header className="App-header">
				<Signin />
				<Signup />
			</header>
		</div>
	);
}

export default App;
