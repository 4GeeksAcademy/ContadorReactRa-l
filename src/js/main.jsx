import React from 'react'
import ReactDOM from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css"
import Home from './components/Home'

let counter = 0;
const root = ReactDOM.createRoot(document.getElementById('root'));

setInterval(() => {
    counter++;
    root.render(
        <React.StrictMode>
            <Home counter={counter} />
        </React.StrictMode>
    );
}, 1000);