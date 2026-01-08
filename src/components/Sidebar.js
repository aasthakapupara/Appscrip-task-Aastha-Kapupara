import styles from "../styles/Sidebar.module.css";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h3>Filters</h3>

      <div className={styles.group}>
        <label className={styles.option}>
          <input type="checkbox" /> Bags
        </label>
        <label className={styles.option}>
          <input type="checkbox" /> Toys
        </label>
        <label className={styles.option}>
          <input type="checkbox" /> Accessories
        </label>
      </div>

      <div className={styles.group}>
        <label className={styles.option}>
          <input type="checkbox" /> Men
        </label>
        <label className={styles.option}>
          <input type="checkbox" /> Women
        </label>
      </div>
    </aside>
  );
}
