import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-brand">
          <h2>TECH OCCAZ</h2>
          <p>
            Votre destination pour les meilleurs produits informatiques,
            gaming et accessoires high-tech.
          </p>
        </div>

        {/* CENTER */}
        <div className="footer-links">
          <h3>Navigation</h3>

          <a href="/">Accueil</a>
          <a href="/Nosproduit">Nos Produits</a>
          <a href="/login">Se Connecter</a>
        </div>

        {/* RIGHT */}
        <div className="footer-contact">
          <h3>Contact</h3>

          <p>Email : TECH OCCAZ@gmail.com</p>
          <p>Tel : +216 98 345 678</p>

          <div className="footer-socials">
            <FaFacebookF />
            <FaInstagram />
            <FaLinkedinIn />
            <FaGithub />
          </div>

          <div className="payment-cards">
 <img
  src="https://cdn-icons-png.flaticon.com/512/349/349221.png"
  alt="visa"
/>

  <img
    src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png"
    alt="mastercard"
  />

  <img
    src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
    alt="paypal"
  />
</div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 TECH OCCAZ | Tous droits réservés</p>
      </div>
    </footer>
  );
}

export default Footer;