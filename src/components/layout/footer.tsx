export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-secondary border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {currentYear} Geoverse. All rights reserved.</p>
        <p className="text-xs mt-2">A subsidiary of Geolah Inc.</p>
      </div>
    </footer>
  );
}
