import React from "react";
import "../spotify/Black.css";
import {
  FaInstagram,
  FaFacebookF,
  FaSpotify,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="spotify-footer">
      <div className="footer-top">
        <div className="footer-logo">
          <FaSpotify />
          <span>Spotify</span>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>COMPANY</h4>
            <a href="/">About</a>
            <a href="/">Jobs</a>
            <a href="/">For the Record</a>
          </div>

          <div className="footer-column">
            <h4>COMMUNITIES</h4>
            <a href="/">For Artists</a>
            <a href="/">Developers</a>
            <a href="/">Advertising</a>
            <a href="/">Investors</a>
            <a href="/">Vendors</a>
          </div>

          <div className="footer-column">
            <h4>USEFUL LINKS</h4>
            <a href="/">Support</a>
            <a href="/">Web Player</a>
            <a href="/">Free Mobile App</a>
            <a href="/">Import your music</a>
          </div>

          <div className="footer-column">
            <h4>SPOTIFY PLANS</h4>
            <a href="/">Premium Individual</a>
            <a href="/">Premium Duo</a>
            <a href="/">Premium Family</a>
            <a href="/">Premium Student</a>
            <a href="/">Spotify Free</a>
          </div>
        </div>

        <div className="social-icons">
          <a href="/">
            <FaInstagram />
          </a>
          <a href="/">
            <FaXTwitter />
          </a>
          <a href="/">
            <FaFacebookF />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="bottom-links">
          <a href="/">Legal</a>
          <a href="/">Safety & Privacy Center</a>
          <a href="/">Privacy Policy</a>
          <a href="/">Cookies</a>
          <a href="/">About Ads</a>
          <a href="/">Accessibility</a>
        </div>

        <div className="bottom-right">
          <div className="country"> India (English)</div>
          <div className="copyright">
            © 2026 Spotify AB
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;