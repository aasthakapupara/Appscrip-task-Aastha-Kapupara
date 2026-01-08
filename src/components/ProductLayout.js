import { useState } from "react";
import styles from "../styles/ProductLayout.module.css";
import ProductGrid from "./ProductGrid";
import FilterSidebar from "./FilterSidebar";

const SORT_OPTIONS = [
  "RECOMMENDED",
  "NEWEST FIRST",
  "POPULAR",
  "PRICE : HIGH TO LOW",
  "PRICE : LOW TO HIGH",
];

export default function ProductLayout({ products }) {
  const [showFilter, setShowFilter] = useState(true); 
  const [mobileFilter, setMobileFilter] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("RECOMMENDED");

  const handleSortSelect = (option) => {
    setSelectedSort(option);
    setSortOpen(false);
  };

  return (
    <>
      {/* DESKTOP FILTER HEADER */}
      <div className={styles.filterHeader}>
        <div className={styles.left}>
          <span className={styles.count}>3425 ITEMS</span>

          <button
            className={styles.hideFilter}
            onClick={() => setShowFilter(!showFilter)}
          >
            {showFilter ? "< HIDE FILTER" : "> SHOW FILTER"}
          </button>
        </div>

        <div className={styles.right}>
          <button
            className={styles.sortBtn}
            onClick={() => setSortOpen(!sortOpen)}
          >
            {selectedSort} <span className={styles.arrow}>⌄</span>
          </button>

          {sortOpen && (
            <ul className={styles.sortDropdown}>
              {SORT_OPTIONS.map((option) => (
                <li
                  key={option}
                  className={option === selectedSort ? styles.active : ""}
                  onClick={() => handleSortSelect(option)}
                >
                  {option === selectedSort && "✓ "}
                  {option}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* MOBILE FILTER BAR */}
      <div className={styles.mobileBar}>
        <button onClick={() => setMobileFilter(!mobileFilter)}>FILTER</button>

        <span className={styles.divider}></span>

        <div className={styles.mobileSortWrapper}>
          <button
            className={styles.sortBtn}
            onClick={() => setSortOpen(!sortOpen)}
          >
            {selectedSort} <span className={styles.arrow}>⌄</span>
          </button>

          {sortOpen && (
            <ul className={styles.sortDropdown}>
              {SORT_OPTIONS.map((option) => (
                <li
                  key={option}
                  className={option === selectedSort ? styles.active : ""}
                  onClick={() => handleSortSelect(option)}
                >
                  {option === selectedSort && "✓ "}
                  {option}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* MOBILE FILTER DRAWER */}
      {mobileFilter && (
        <div className={styles.mobileFilterDrawer}>
          <FilterSidebar />
        </div>
      )}

      {/* MAIN CONTENT */}
      <div
        className={`${styles.content} ${!showFilter ? styles.noFilter : ""}`}
      >
        {showFilter && <FilterSidebar />}
        <ProductGrid products={products} />
      </div>
    </>
  );
}
