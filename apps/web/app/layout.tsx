export const metadata = {
  title: 'EDEP - Evlilik Değerlendirme Platformu',
  description: 'Yapay zeka destekli analizlerle ilişkinizi anlayın',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  )
}


