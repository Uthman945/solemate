export default function Footer() {
  return (
    <footer className="border-t border-black/10 mt-16">
      <div className="container py-8 text-sm text-foreground/70 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <p>© {new Date().getFullYear()} Sole & Ember. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Support</a>
        </div>
      </div>
    </footer>
  );
}