import React, { useState, useEffect } from "react";

const FakeSearch = () => {
  const products = [
    "iPhone 15",
    "Samsung S23",
    "MacBook Pro",
    "iPad Air",
    "Sony Headphones",
    "Apple Watch",
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      const results = products.filter((item) =>
        item.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredProducts(results);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <ul>
        {filteredProducts.map((product, index) => (
          <li key={index}>{product}</li>
        ))}
      </ul>

      {filteredProducts.length === 0 && <p>No products found.</p>}
    </div>
  );
};

export default FakeSearch;
