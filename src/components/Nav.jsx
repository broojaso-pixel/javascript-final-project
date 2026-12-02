import { useState } from "react";
import { useNavigate } from "react-router-dom";
import fesLogo from "../assets/fes-logo.png";

function Nav() {
  const [searchInput, setSearchInput] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    const searchTerm = searchInput.trim();

    if (searchTerm) {
      navigate(`/?search=${encodeURIComponent(searchTerm)}`);
      setSearchInput("");
    }
  }

  return (
    <nav className="nav">
      <a href="/" className="logo">
        <img src={fesLogo} className="logo__img" alt="Simplified Flix logo" />
        <h1 className="logo__title">
          Simplified <span>Flix</span>
        </h1>
      </a>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search-form__input"
          placeholder="Search for movies..."
          aria-label="Search for movies"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />

        <button className="search-form__button" type="submit">
          Search
        </button>
      </form>
    </nav>
  );
}

export default Nav;