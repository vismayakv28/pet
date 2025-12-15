import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search by name or breed..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{ marginTop: "10px", width: "50%" }}
    />
  );
}

export default SearchBar;