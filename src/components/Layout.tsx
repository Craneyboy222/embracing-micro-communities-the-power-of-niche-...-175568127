import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Navigation from './Navigation';
import Sidebar from './Sidebar';

const Layout: React.FC = ({ children }) => {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <Navigation />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-grow p-4">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;