import './App.css';
import SzavakProvider from './contexts/SzavakContext';
import SzavakPage from './pages/SzavakPage';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="App">
      <SzavakProvider>
        <SzavakPage />
      </SzavakProvider>
    </div>
  );
}

export default App;
