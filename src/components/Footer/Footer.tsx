import social1 from "../../assets/images/footer/social1.svg";
import social2 from "../../assets/images/footer/social2.svg";
import supporter from "../../assets/images/footer/supporter.png";
import award1 from "../../assets/images/footer/award1.png";
import award2 from "../../assets/images/footer/award2.png";
import award3 from "../../assets/images/footer/award3.png";

import siteConfig from "../../../config/site.config.ts";
import styles from './Footer.module.scss'
import useIsMobile from "../../hooks/useIsMobile.ts";

const Footer = () => {
    const socials = [social1, social2];
    const isMobile = useIsMobile();

    return (<footer className={styles.footer}>
        <div className={styles.footer__leftColumn}>
            <div className={styles.footer__element}
                 style={{width: '298px'}}>
                <p className={styles.footer__title}>
                    Physical Address:
                </p>

                <address className={styles.footer__link}
                         style={{fontStyle: 'normal'}}>
                    {siteConfig.address}
                </address>
            </div>

            <div className={styles.footer__element}>
                <p className={styles.footer__title}>
                    Phone:
                </p>

                <a className={styles.footer__link}
                   href={`tel:${siteConfig.phone.href}`}
                >
                    {siteConfig.phone.display}
                </a>
            </div>

            <div className={styles.footer__element}>
                <p className={styles.footer__title}>
                    Hours of Operation:
                </p>

                <ul className={styles.footer__supportInfo}>
                    <li>Our Online Support is available 24/7</li>
                    <li>Monday – Friday: <time>9:00 AM – 5:00 PM</time></li>
                    <li>Saturday: <time>9:00 AM – 2:00 PM</time></li>
                    <li>Sunday: Closed</li>
                </ul>
            </div>
        </div>

        <div className={styles.footer__rightColumn}>
            <div className={styles.footer__rightColumn__topInfo}>
                <div className={styles.footer__rightColumn__topInfo__leftContainer}>
                    <div className={styles.footer__rightColumn__topInfo__socialAndSupporter}>
                        <div className={styles.footer__element}>
                            <p className={styles.footer__title}>
                                Follow Us:
                            </p>

                            <div className={styles.footer__social}>
                                {socials.map((social, index) => (
                                    <a href={"#"}
                                       key={index}
                                       className={styles.footer__social__icon}>
                                        <img src={social} alt={`social icon${index}`}/>
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className={styles.footer__supporter}>
                            <p className={styles.footer__supporter__byline}>
                                Brought to you by
                            </p>

                            <img className={styles.footer__supporter__image}
                                 src={supporter}
                                 alt="supporter icon"/>
                        </div>
                    </div>

                    <div className={styles.footer__badges}>
                        <a href={"#"}
                           style={isMobile ? {width: '44px', height: '40px'} : {}}>
                            <img src={award1}
                                 className={styles.footer__badges__icon}
                                 alt={'award1'}/>
                        </a>

                        <a href={"#"}
                           style={isMobile ? {width: '35px', height: '40px'} : {}}>
                            <img src={award2}
                                 className={styles.footer__badges__icon}
                                 alt={'award2'}/>
                        </a>

                        <a href={"#"}
                           style={isMobile ? {width: '103px', height: '40px'} : {}}>
                            <img src={award3}
                                 className={styles.footer__badges__icon}
                                 alt={'award3'}/>
                        </a>
                    </div>
                </div>

                <div className={styles.footer__rightColumn__topInfo__rightContainer}>
                    <div className={styles.footer__resources}>
                        <a href={"#"}
                           className={styles.footer__resources__resource}>
                            Blog
                        </a>

                        <a href={"#"}
                           className={styles.footer__resources__resource}>
                            FAQ
                        </a>
                    </div>

                    <div className={styles.footer__resources}>
                        <a href={"#"}
                           className={styles.footer__resources__resource}>
                            Privacy Policy
                        </a>

                        <a href={"#"}
                           className={styles.footer__resources__resource}>
                            Terms & Conditions
                        </a>
                    </div>
                </div>
            </div>

            <div className={styles.footer__copyright}>
                <span className={styles.footer__span}
                      style={isMobile ? {width: '268px'} : {}}>
                    Copyright {siteConfig.copyright} - All Rights Reserved
                </span>

                <span className={styles.footer__span}>
                    Created By <a href={"#"}
                                  className={styles.footer__link}
                                  style={{fontSize: "14px"}}>
                        Comrade Digital Marketing Agency</a>
                </span>
            </div>
        </div>
    </footer>)
}

export default Footer;