import siteConfig from "../../../../config/site.config.ts";
import logo from "../../../assets/images/header/logo-mobile.png";
import title from "../../../assets/images/header/title-mobile.png";
import phone from "../../../assets/images/icons/phone.svg";
import burger from "../../../assets/images/icons/burger.svg";
import close from "../../../assets/images/icons/close.svg";
import {useEffect, useState} from "react";
import styles from "../Header.module.scss";

const HeaderMobile = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [openSubmenuIndex, setOpenSubmenuIndex] = useState<number | null>(null);

    const validSubmenuIndex: boolean =
        openSubmenuIndex !== null &&
        siteConfig.nav[openSubmenuIndex].type === "dropdown" &&
        openSubmenuIndex >= 0 &&
        openSubmenuIndex < siteConfig.nav.length;

    const toggleMenu = () => {
        setMenuOpen(prev => !prev);
        openSubmenuIndex !== null && setOpenSubmenuIndex(null);
    }

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "auto";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [menuOpen]);

    return (<>
        <header className={styles.header}
                style={{height: `${siteConfig.heightHeaderMobile}px`}}>
            <div className={styles.header__logoWrapper}>
                <img src={logo} alt="logo" className={styles.header__logo}/>
                <img src={title} alt="title" className={styles.header__title}/>
            </div>

            <div className={styles.header__phoneBtnWrapper}>
                <a href={`tel:${siteConfig.phone}`}
                   style={{height: "41px"}}>
                    <img src={phone}
                         alt="phone"
                         className={styles.header__iconPhone}
                    />
                </a>

                <button
                    className={styles.header__burger}
                    aria-label="Toggle menu"
                    onClick={toggleMenu}
                >
                    <img src={menuOpen ? close : burger}
                         alt="burger"
                    />
                </button>
            </div>
        </header>

        {menuOpen && (
            <nav className={styles.header__mobileMenu}
                 style={{height: `calc(100vh - ${siteConfig.heightHeaderMobile}px)`}}>

                <ul className={styles.header__list}>
                    {!validSubmenuIndex
                        ? (
                            siteConfig.nav.map((item, index) => (
                                <li key={index}
                                    className={styles.header__navItem}>
                                    {item.type === 'link' && (
                                        <a
                                            href={item.route}
                                            className={styles.header__navItem__link}
                                            onClick={toggleMenu}
                                        >
                                            {item.name}
                                        </a>
                                    )}
                                    {item.type === "dropdown" && (
                                        <button
                                            className={styles.header__navItem}
                                            onClick={() => setOpenSubmenuIndex(index)}
                                        >
                                            {item.name}
                                            <span>&gt;</span>
                                        </button>
                                    )}
                                </li>
                            ))
                        ) : (
                            <div className={styles.header__submenu}>
                                <button
                                    className={styles.header__navItem}
                                    onClick={() => setOpenSubmenuIndex(null)}>
                                    <span>&lt;</span>
                                    Back to the menu
                                </button>

                                <div className={styles.header__list}>
                                    {openSubmenuIndex !== null && siteConfig.nav[openSubmenuIndex].routes?.map((route, index) => (
                                        <>
                                            <li
                                                key={index}
                                                className={styles.header__navItem}
                                                style={{"fontSize": "18px"}}
                                            >
                                                <a
                                                    href={route.path}
                                                    className={styles.header__navItem__link}
                                                    onClick={toggleMenu}
                                                >
                                                    {route.name}
                                                </a>
                                            </li>
                                        </>
                                    ))}
                                </div>

                                <a
                                    href={"#"}
                                    className={styles.header__submenu__viewAll}
                                >
                                    View All Services
                                </a>
                            </div>
                        )}
                </ul>
                <button className={styles.header__btn}>
                    Get your free estimate
                </button>
            </nav>
        )}
    </>)
}

export default HeaderMobile;