import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import {BrowserRouter} from 'react-router-dom' 
import StoreContextProvider from './context/StoreContext.jsx'
 
// Always start at the top of the page: drop any section hash left in the URL
// (e.g. /#explore-menu) and stop the browser restoring an old scroll position.
window.history.scrollRestoration = 'manual'
if (window.location.hash) {
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <StoreContextProvider>
        <App />

      </StoreContextProvider>
    
    </BrowserRouter>
  
)
