import { Container } from 'react-bootstrap';

import Header from './components/Header';
import Footer from './components/Footer';

import HomeScreen from './screens/HomeScreen.jsx';

import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import ProductView from './screens/ProductView.jsx';
import ProductDetail from './screens/ProductDetail.jsx';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Header />

        <main className="flex-grow-1 py-3">
          <Container>
            <Routes>
              <Route path='/' element={<HomeScreen />} exact />
              <Route path='/products' element={<ProductView />} exact />
              <Route path='/product/:id' element={<ProductDetail />} />
            </Routes>
          </Container>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
