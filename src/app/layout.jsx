import Script from 'next/script';
import '../../styles/globals.css'

import React from 'react';

export const metadata = {
  title: "Calculateur de cout de produit - GH Soft Algérie ",
  description: "Votre plateforme E-Commerce 100% Algérienne",
  manifest: '/manifest.json'
};

export default function Layout({ children }) {
  return (
    <html>
      <head>
        {/* Google Analytics */}
        <Script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=G-P1SPL5FS6F`}
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-P1SPL5FS6F', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </head>
      <body>
        {children}
        
      </body>
    </html>
  );
}
