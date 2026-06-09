import Header from './components/Header';
import Footer from './components/Footer';

import Main from './components/Main';
import SideBar from './components/SideBar';

import './App.css';
import './components/Layout.css';

function App() {
  return (
    <>
      <Header />
      <div className="content-section">
        <SideBar />
        <Main />
      </div>
      <Footer />
    </>
  );
}

export default App;
