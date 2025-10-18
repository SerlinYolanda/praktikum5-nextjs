export default function NoNavbarLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-gray-50 text-gray-800">
        <main className="container mx-auto px-4 py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
