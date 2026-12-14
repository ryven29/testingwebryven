import "./globals.css"

export const metadata = {
  title: "Ryven | Bio Link",
  description: "Bio-Link Ryven",
  author: "Ryven",
  keywords: "ryven, venzy, ryzen, fikk, fikri, ryvenz",
  robots: {
    index: true,
    follow: true,
  },
}

export default function Layout({ children }) {
  return (
    <html lang="id">
      <body className="bg-black text-white min-h-screen comic-font-sans transition-colors duration-300">
        {children}
      </body>
    </html>
  )
}
