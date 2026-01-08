import { useState } from "react";
import styles from "../styles/Header.module.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      {/* TOP BLACK BAR */}
      <div className={styles.topBar}>
        <div className={styles.desktopOnly}>
          <span className={styles.topItem}>
            <img src="/images/info-icon.png" alt="" />
            Lorem ipsum dolor
          </span>
          <span className={styles.topItem}>
            <img src="/images/info-icon.png" alt="" />
            Lorem ipsum dolor
          </span>
          <span className={styles.topItem}>
            <img src="/images/info-icon.png" alt="" />
            Lorem ipsum dolor
          </span>
        </div>

        <div className={styles.mobileOnly}>
          <img src="/images/info-icon.png" alt="" />
          <span>Lorem ipsum dolor</span>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className={styles.mainHeader}>
        {/* LEFT */}
        <div className={styles.leftGroup}>
          <img
            src="/images/menu-icon.png"
            alt="Menu"
            className={styles.menuIcon}
            onClick={() => setMenuOpen(!menuOpen)}
          />

          <img
            src="/images/logo2.jpg"
            alt="Brand"
            className={styles.brandIcon}
          />
        </div>

        {/* CENTER */}
        <div className={styles.logo}>LOGO</div>

        {/* RIGHT */}
        <div className={styles.rightIcons}>
          <img src="/images/icon-search.png" alt="Search" />
          <img src="/images/icon-wishlist.png" alt="Wishlist" />
          <img src="/images/icon-bag.png" alt="Cart" />

          <img
            src="/images/icon-user.png"
            alt="User"
            className={styles.desktopOnly}
          />

          <select className={`${styles.langSelect} ${styles.desktopOnly}`}>
            <option>ENG</option>
            <option>HIN</option>
          </select>
        </div>
      </div>

      <nav className={styles.desktopNav}>
        <a href="#">SHOP</a>
        <a href="#">SKILLS</a>
        <a href="#">STORIES</a>
        <a href="#">ABOUT</a>
        <a href="#">CONTACT US</a>
      </nav>
      
      {/* MOBILE BREADCRUMB */}
      <p className={styles.mobileBreadcrumb}>
        <span>HOME</span> | <strong>SHOP</strong>
      </p>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <p>Shop</p>
          <p>Skills</p>
          <p>Stories</p>
          <p>About</p>
          <p>Contact</p>
        </div>
      )}
    </header>
  );
}
