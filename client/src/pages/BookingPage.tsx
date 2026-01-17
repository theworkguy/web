import React from 'react';
import BookJohn from '../sections/BookJohn';
import Contact from '../sections/Contact';

const BookingPage: React.FC = () => {
  return (
    <div className="pt-20">
      <BookJohn />
      <Contact />
    </div>
  );
};

export default BookingPage;
