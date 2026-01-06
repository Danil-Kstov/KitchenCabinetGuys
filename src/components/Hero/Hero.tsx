import adv1 from '../../assets/images/icons/adv_1.svg';
import adv2 from '../../assets/images/icons/adv_2.svg';
import adv3 from '../../assets/images/icons/adv_3.svg';
import styles from './Hero.module.scss'
import siteConfig from "../../../config/site.config.ts";
import useIsMobile from "../../hooks/useIsMobile.ts";

const Hero = () => {
    const isMobile = useIsMobile();
    const adv = [adv1, adv2, adv3];
    const p = [
        '<span>Unlock 70% savings:</span><br/>reface instead of replace',
        'Transform your kitchen<br/><span>in 3-5 days</span>',
        'Kitchen <span>financing</span><br/> options available'
    ]

    return (
        <section className={styles.hero}
                 style={{marginTop: `${isMobile ? -siteConfig.heightHeaderMobile 
                                                : -siteConfig.heightHeaderWeb}px`}}
                 id="hero">
            <div className={styles.hero__content}>
                <h1 className={styles.hero__content__title}>Your Kitchen Refacing Solution</h1>
                <p className={styles.hero__content__description}>Bringing New Life to Your Kitchen Cabinets:
                    American-Made, Family-Owned Company</p>
                <div className={styles.hero__buttons}>
                    <button className={styles.hero__buttons__get}>Get Your Free Estimate</button>
                    <button className={styles.hero__buttons__show}>View Our Process</button>
                </div>
            </div>
            <div className={styles.hero__advantages}>
                {p.map((item, index) => (
                    <div className={styles.hero__advantages__item}
                         key={index}>
                        <div className={styles.hero__advantages__item__icon}>
                            <img src={adv[index]} alt="advantage"/>
                        </div>
                        <p
                            className={styles.hero__advantages__item__p}
                            dangerouslySetInnerHTML={{ __html: item }}
                        />
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Hero;