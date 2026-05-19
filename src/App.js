import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home';
import ChessPlayers from './ChessPlayers';
import NewChessPlayer from './NewChessPlayer';
import Navbar from './Navbar';
import SingleChessPlayer from './SingleChessPlayer';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Navbar/>
      <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/jatekosok' element={<ChessPlayers/>}/>
      <Route path='/jatekos/:id' element={<SingleChessPlayer/>}/>
      <Route path='/ujjatekos' element={<NewChessPlayer/>}/>

      </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;
