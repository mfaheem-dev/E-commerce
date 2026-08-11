import { useState } from "react";
import styles from "./Header.module.css";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaTags,
  FaInfoCircle,
  FaUser,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaSearch,
  FaTachometerAlt,
  FaBoxOpen,
  FaPlusCircle,
  FaShoppingCart,
  FaChartLine,
} from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  let user = null;

  try {
    const userData = localStorage.getItem("user");

    if (userData && userData !== "undefined") {
      const parsedUser = JSON.parse(userData);

      // User tabhi valid hoga jab ye tamam fields mojood hon
      if (
        parsedUser &&
        parsedUser._id &&
        parsedUser.name &&
        parsedUser.email &&
        (parsedUser.role === "customer" || parsedUser.role === "host")
      ) {
        user = parsedUser;
      } else {
        localStorage.removeItem("user");
      }
    }
  } catch (error) {
    localStorage.removeItem("user");
    user = null;
  }

  const isLoggedIn = user !== null;
  const role = isLoggedIn ? user.role : null;
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.navbar}>
          <div className={styles.logo}>
            <h2>UrbanWear</h2>
          </div>

          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* ================= HOST ================= */}

          {isLoggedIn && role === "host" && (
            <>
              <ul className={`${styles.menu} ${menuOpen ? styles.active : ""}`}>
                <li>
                  <Link to="/host">
                    <FaTachometerAlt /> Dashboard
                  </Link>
                </li>

                <li>
                  <Link to="/add-product">
                    <FaPlusCircle /> Add Product
                  </Link>
                </li>

                <li>
                  <Link to="/products">
                    <FaBoxOpen /> Edit Products
                  </Link>
                </li>

                <li>
                  <Link to="/orders">
                    <FaShoppingCart /> Orders
                  </Link>
                </li>

                <li>
                  <Link to="/sales">
                    <FaChartLine /> Sales Analysis
                  </Link>
                </li>
                <li>
                  <Link to="/host-profile">
                    <FaUser /> Profile
                  </Link>
                </li>
              </ul>

              <div className={styles.searchBox}>
                <FaSearch className={styles.searchIcon} />
                <input type="text" placeholder="Search Products..." />
              </div>

              <div className={styles.buttons}>
                <button className={styles.logout} onClick={handleLogout}>
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            </>
          )}

          {/* ================= CUSTOMER ================= */}

          {isLoggedIn && role === "customer" && (
            <>
              <ul className={`${styles.menu} ${menuOpen ? styles.active : ""}`}>
                <li>
                  <Link to="/">
                    <FaHome /> Dashboard
                  </Link>
                </li>

                <li>
                  <Link to="/discount">
                    <FaTags /> Discount
                  </Link>
                </li>

                <li>
                  <Link to="/about">
                    <FaInfoCircle /> About
                  </Link>
                </li>

                <li>
                  <Link to="/profile">
                    <FaUser /> Profile
                  </Link>
                </li>
              </ul>

              <div className={styles.searchBox}>
                <FaSearch className={styles.searchIcon} />
                <input type="text" placeholder="Search Products..." />
              </div>

              <div className={styles.buttons}>
                <button className={styles.logout} onClick={handleLogout}>
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            </>
          )}

          {/* ================= GUEST ================= */}

          {!isLoggedIn && (
            <>
              <ul className={`${styles.menu} ${menuOpen ? styles.active : ""}`}>
                <li>
                  <Link to="/">
                    <FaHome /> Dashboard
                  </Link>
                </li>

                <li>
                  <Link to="/discount">
                    <FaTags /> Discount
                  </Link>
                </li>

                <li>
                  <Link to="/about">
                    <FaInfoCircle /> About
                  </Link>
                </li>
              </ul>

              <div className={styles.searchBox}>
                <FaSearch className={styles.searchIcon} />
                <input type="text" placeholder="Search Products..." />
              </div>

              <div className={styles.buttons}>
                <Link to="/login" className={styles.login}>
                  <FaSignInAlt /> Login
                </Link>

                <Link to="/signup" className={styles.signup}>
                  <FaUserPlus /> Sign Up
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
