import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* TOP SECTION */}
      <div className={styles.top}>
        {/* Newsletter */}
        <div>
          <h4 className={styles.title}>BE THE FIRST TO KNOW</h4>
          <p className={styles.text}>Sign up for updates from mettä muse.</p>

          <form className={styles.newsletter}>
            <input
              type="email"
              placeholder="Enter your e-mail..."
              aria-label="Email address"
            />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>

        {/* Contact + Currency */}
        <div>
          <h4 className={styles.title}>CONTACT US</h4>
          <p className={styles.text}>+44 221 133 5360</p>
          <p className={styles.text}>customercare@mettamuse.com</p>

          <h4 className={`${styles.title} ${styles.mt}`}>CURRENCY</h4>
          <div className={styles.currency}>
            <img src="/images/flag-us.png" alt="USD" />
            <span>USD</span>
          </div>

          <p className={styles.small}>
            Transactions will be completed in Euros and a currency reference is
            available on hover.
          </p>
        </div>
      </div>

      <hr className={styles.divider} />

      {/* BOTTOM SECTION */}
      <div className={styles.bottom}>
        <div>
          <h4 className={styles.title}>mettä muse</h4>
          <ul className={styles.list}>
            <li className={styles.item}>About Us</li>
            <li className={styles.item}>Stories</li>
            <li className={styles.item}>Artisans</li>
            <li className={styles.item}>Boutiques</li>
            <li className={styles.item}>Contact Us</li>
            <li className={styles.item}>EU Compliances Docs</li>
          </ul>
        </div>

        <div>
          <h4 className={styles.title}>QUICK LINKS</h4>
          <ul className={styles.list}>
            <li className={styles.item}>Orders & Shipping</li>
            <li className={styles.item}>Join/Login as a Seller</li>
            <li className={styles.item}>Payment & Pricing</li>
            <li className={styles.item}>Return & Refunds</li>
            <li className={styles.item}>FAQs</li>
            <li className={styles.item}>Privacy Policy</li>
            <li className={styles.item}>Terms & Conditions</li>
          </ul>
        </div>

        <div>
          <h4 className={styles.title}>FOLLOW US</h4>
          <div className={styles.socials}>
            <img src="/images/icon-instagram.png" alt="Instagram" />
            <img src="/images/icon-linkedin.png" alt="LinkedIn" />
          </div>

          <h4 className={`${styles.title} ${styles.mt}`}>mettä muse ACCEPTS</h4>
          <div className={styles.payments}>
            <img src="/images/gpay.png" alt="Google Pay" />
            <img src="/images/mastercard.png" alt="Mastercard" />
            <img src="/images/paypal.png" alt="PayPal" />
            <img src="/images/amex.png" alt="American Express" />
            <img src="/images/applepay.png" alt="Apple Pay" />
            <img src="/images/opay.png" alt="OPay" />
          </div>
        </div>
      </div>

      <p className={styles.copy}>
        Copyright © 2023 mettamuse. All rights reserved.
      </p>
    </footer>
  );
}
