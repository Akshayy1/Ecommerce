import React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';

import Header from './components/Header';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import NotFoundPage from './pages/NotFoundPage';
import { CartProvider } from './store/CartContext';
import './index.css';

const App: React.FC = () => {
  return (
    <CartProvider>
      <Router>
        <Header />
        <Switch>
          <Route exact path="/" component={HomePage} />
          <Route path="/product/:id/details" component={ProductDetailPage} />
          <Route path="/cart" component={CartPage} />
          <Route component={NotFoundPage} />
        </Switch>
      </Router>
    </CartProvider>
  );
};

export default App;
