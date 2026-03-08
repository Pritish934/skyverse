import './globals.css'

export const metadata = {
  title: 'Skyverse Gaming Café — Enter the Verse',
  description: "Kolkata's premier gaming destination. PS5 consoles, high-performance PCs, and an unrivalled library of AAA titles in Baranagar.",
  keywords: 'gaming cafe, PS5, PC gaming, Baranagar, Kolkata, AAA games, gaming lounge',
  openGraph: {
    title: 'Skyverse Gaming Café',
    description: "Kolkata's premier gaming destination in Baranagar.",
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Exo+2:wght@300;400;600;700;800&family=Share+Tech+Mono&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-[#e8eaf6] font-exo antialiased">
        {children}
      </body>
    </html>
  )
}
