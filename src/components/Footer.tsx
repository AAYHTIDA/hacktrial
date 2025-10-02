import React from "react";

const Footer: React.FC = () => (
  <footer className="bg-neutral-950 text-neutral-400 text-center py-4 text-sm">
    <span>&copy; {new Date().getFullYear()} Streamly. UI demo only. No real content.</span>
  </footer>
);

export default Footer;
