import siteConfig from "../../../../config/site.config.ts";
import logo from "../../../assets/images/header/logo.png";
import title from "../../../assets/images/header/title.png";
import clsx from "clsx";
import upArrow from "../../../assets/images/icons/up-arrow.svg";
import downArrow from "../../../assets/images/icons/down-arrow.svg";
import {useEffect, useRef, useState} from "react";
import styles from "../Header.module.scss";

const HeaderWeb = () => {
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const navRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(e.target as Node)) {
                setOpenMenu(null);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    const handleMenuClick = (
        e: React.MouseEvent,
        name: string,
    ) => {
        e.preventDefault();
        setOpenMenu(prev => (prev === name ? null : name));
    };

    return (<header className={styles.header}
                    style={{height: `${siteConfig.heightHeaderWeb}px`}}>
        <div className={styles.header__logoWrapper}>
            <img src={logo} alt="logo" className={styles.header__logo}/>
            <img src={title} alt="title" className={styles.header__title}/>
        </div>

        <nav className={styles.header__nav} ref={navRef}>
            {siteConfig.nav.map((item) =>
                (<div className={styles.header__navItemWrapper}
                      key={item.name}
                    >
                        {item.type === 'link' ? (
                            <a href={item.route}
                               className={styles.header__navItem}
                            >
                                {item.name}
                            </a>
                        ) : (
                            <button
                                type="button"
                                className={clsx(
                                    styles.header__navItem,
                                    openMenu === item.name && styles['header__navItem--active']
                                )}
                                onClick={(e) => handleMenuClick(e, item.name)}
                            >
                                {item.name}
                                {openMenu === item.name ? <img src={upArrow} alt="up arrow"/>
                                    : <img src={downArrow} alt="down arrow"/>}
                            </button>
                        )}

                        {item.type === 'dropdown' && openMenu === item.name && (item.routes && item.routes.length > 0)
                            && (
                                <div className={styles.header__dropdown}>
                                    {item.routes?.map((subItem) => (
                                        <a
                                            href={subItem.path}
                                            key={subItem.name}
                                            className={styles.header__dropdownItem}
                                        >
                                            {subItem.name}
                                        </a>
                                    ))}
                                </div>
                            )}
                    </div>
                ))}
        </nav>

        <div className={styles.header__phoneBtnWrapper}>
            <a href={`tel:${siteConfig.phone.href}`}
               className={styles.header__phone}>
                {siteConfig.phone.display}
            </a>
            <button className={styles.header__btn}>
                Get a Free Estimate
            </button>
        </div>
    </header>)
}

export default HeaderWeb;