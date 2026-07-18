export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">Vastraa</div>
            <p>Ethnic wear and accessories, handpicked from weavers and artisans across Pakistan.</p>
            
          </div>
          <div>
            <p>Product photography for demo purposes only.<br />Not a real storefront — built as a React learning project.</p>
          </div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} Vastraa. All rights reserved.</div>
      </div>
    </footer>
  );
}
