import './globals.css'

export const metadata = {
  title: 'Shyam Darbaar Restaurant - Best North Indian Food in Jaipur',
  description: 'Premium North Indian restaurant in Jaipur. 779 reviews, 4.5 stars. Authentic Rajasthani & North Indian cuisine.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
