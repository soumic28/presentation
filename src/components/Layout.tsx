import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout-container">
      <div className="scanline"></div>
      <main className="content">
        {children}
      </main>
    </div>
  );
};

export default Layout;
