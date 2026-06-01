export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-none px-4 py-14 text-center sm:px-6 lg:px-8">
        <h3 className="font-display text-2xl font-bold text-primary">Airbnb Host Bundle</h3>
        <p className="mt-3 text-muted-foreground">Everything you need to host like a pro.</p>
        <nav className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-foreground">
          <a href="#" className="hover:text-primary">Contact Us</a>
          <span className="text-primary">•</span>
          <a href="#" className="hover:text-primary">Terms of Use</a>
          <span className="text-primary">•</span>
          <a href="#" className="hover:text-primary">Privacy Policy</a>
        </nav>
        <p className="mt-8 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Airbnb Host Bundle. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
