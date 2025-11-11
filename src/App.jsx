import React from 'react';
import './App.css'
import NavBar from "./components/NavBar.jsx";

function App() {
  return (
    <>
      <NavBar />
    <div className="hero-section">
        <div className="content">
          <h1>Discover Movies Instantly!</h1>
          <p>Find the best films, reviews, and trailers at your fingertips.</p>
           <div className='button'>
        <button>
          watch
        </button>

        <button>
          add
        </button>
      </div>
        </div>  
      </div>
     
    
    </>
  );
}

export default App;

