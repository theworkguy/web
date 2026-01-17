import React from 'react';
import { Route, Switch } from 'wouter';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import AboutPage from './pages/AboutPage';
import BooksPage from './pages/BooksPage';
import MoviesPage from './pages/MoviesPage';
import MediaPage from './pages/MediaPage';
import BookingPage from './pages/BookingPage';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <Switch>
          <Route path="/">
            <Hero />
          </Route>
          <Route path="/about" component={AboutPage} />
          <Route path="/books" component={BooksPage} />
          <Route path="/movies" component={MoviesPage} />
          <Route path="/media" component={MediaPage} />
          <Route path="/booking" component={BookingPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

export default App;
