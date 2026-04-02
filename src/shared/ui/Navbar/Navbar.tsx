import { Link, NavLink } from "react-router";
import s from "./Navbar.module.scss";

import logo from "./assets/logo.png";
import like from "./assets/like.svg";
import notifi from "./assets/notifi.svg";
import foto from "./assets/foto.png";

export const Navbar = () => {
  return (
    <nav className={s.navbar}>
      <div className={s.container}>
        <Link to="/" className={s.logoLink}>
          <img alt="logo" src={logo} className={s.logoImage} />
        </Link>

        <div className={s.rightSection}>
          <div className={s.actionsMenu}>
            <img alt="like" src={like} className={s.actionIcon} />
            <img alt="notifications" src={notifi} className={s.actionIcon} />
          </div>

          <div className={s.userInfo}>
            <img alt="user avatar" src={foto} className={s.userAvatar} />
            <p className={s.userName}>Ivan1234</p>
          </div>
        </div>
      </div>
    </nav>
  );
};
