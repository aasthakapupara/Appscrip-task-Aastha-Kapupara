import { useState } from "react";
import styles from "../styles/FilterSidebar.module.css";

const FILTER_DATA = {
  "IDEAL FOR": ["Men", "Women", "Baby & Kids"],
  OCCASION: ["Casual", "Formal", "Party", "Festive"],
  WORK: ["Office", "Remote", "Field"],
  FABRIC: ["Cotton", "Linen", "Silk", "Denim"],
  SEGMENT: ["Premium", "Mid", "Budget"],
  "SUITABLE FOR": ["Summer", "Winter", "All Season"],
  "RAW MATERIALS": ["Organic", "Recycled", "Synthetic"],
  PATTERN: ["Solid", "Printed", "Textured"],
};

export default function FilterSidebar() {
  const [openCategory, setOpenCategory] = useState("IDEAL FOR");

  return (
    <aside className={styles.sidebar}>
      {/* CUSTOMIZABLE */}
      <div className={styles.customizable}>
        <input type="checkbox" />
        <label>CUSTOMIZABLE</label>
      </div>

      {/* FILTER CATEGORIES */}
      {Object.entries(FILTER_DATA).map(([title, options]) => (
        <div key={title} className={styles.filterItem}>
          {/* HEADER */}
          <div
            className={styles.filterHeader}
            onClick={() =>
              setOpenCategory(openCategory === title ? null : title)
            }
          >
            <span>{title}</span>
            <span className={styles.arrow}>
              {openCategory === title ? "⌃" : "⌄"}
            </span>
          </div>

          {/* BODY */}
          {openCategory === title && (
            <div className={styles.filterBody}>
              <span className={styles.all}>All</span>

              <button className={styles.clear}>Unselect all</button>

              {options.map((option) => (
                <label key={option} className={styles.option}>
                  <input type="checkbox" />
                  {option}
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
    </aside>
  );
}
