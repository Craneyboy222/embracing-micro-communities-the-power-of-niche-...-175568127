import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>Enterprise Community Platform</title>
        <meta name="description" content="A platform to build and manage communities." />
      </head>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
};

export default Layout;