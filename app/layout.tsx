import Header from "./components/header";
import Footer from "./footer/page";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
      <Header/>
        {children}
        <Footer />
      </body>
    </html>
  );
}