import Router from './services/router.js';
import Navbar from './components/Navbar.js';
import Footer from './components/Footer.js';

const App = () => {
  return `
    <div class="min-h-screen flex flex-col">
      ${Navbar()}
      <main class="flex-grow">
        <div id="app-content"></div>
      </main>
      ${Footer()}
    </div>
  `;
};

// Initialize router when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  Router();
});

export default App;
