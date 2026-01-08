import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [language, setLanguage] = useState("EN");
  const [wishlist, setWishlist] = useState([]);
  const [filters, setFilters] = useState({});
  const [cart, setCart] = useState([]);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        wishlist,
        setWishlist,
        filters,
        setFilters,
        cart,
        setCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
