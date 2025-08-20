function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <input
      type="text"
      placeholder="Search recipes..."
      value={searchTerm}
      onChange={e => setSearchTerm(e.target.value)}
      style={{ padding: "8px", marginBottom: "20px", width: "100%" }}
    />
  );
}

export default SearchBar;
