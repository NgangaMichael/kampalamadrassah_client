import './styles/scss/main.scss';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/index.jsx';
import UnreadCommPopup from "./components/UnreadCommPopup";

function App() {
  return (
    <>
      <Router>
        <AppRoutes />
        <UnreadCommPopup />
      </Router>
    </>
  );
}

export default App;
