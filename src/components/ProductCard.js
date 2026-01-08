import styles from "../styles/ProductCard.module.css";

export default function ProductCard({ product }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={product.image} alt={product.name} />

        {product.outOfStock && (
          <div className={styles.overlay}>OUT OF STOCK</div>
        )}
      </div>

      <h3>{product.name}</h3>
      <p className={styles.priceText}>
        Sign in or Create an account to see pricing
      </p>

      <button className={styles.wishlist}>♡</button>
    </article>
  );
}
