import ourServices1 from '../../assets/images/our_services/our_services_1.png';
import ourServices2 from '../../assets/images/our_services/our_services_2.png';
import ourServices3 from '../../assets/images/our_services/our_services_3.png';
import InfoService from "./components/InfoService/InfoService.tsx";
import styles from './OurServices.module.scss'
import siteConfig from "../../../config/site.config.ts";
import useIsMobile from "../../hooks/useIsMobile.ts";

const OurServices = () => {
    const isMobile = useIsMobile();

    return (<section className={styles.services} id="services">
        <h1 className={styles.services__title}>Our Services</h1>

        <div className={styles.services__container}>
            <img src={ourServices1} alt="Service 1" className={styles.services__container__image}/>

            <InfoService
                className={!isMobile ? styles.container1 : ''}
                topTitle={'Refresh Your Existing Kitchen with'}
                title={siteConfig.services[0]}
                subtitle={'Keep Your Existing Doors'}
                description={`Our cabinet refacing service transforms the appearance of your kitchen while preserving 
                its original layout and the structure of your existing cabinets and drawer fronts.`}
            />
        </div>

        <div className={styles.services__container}
             style={isMobile ? {flexDirection: "column-reverse"} : {"gap": "107px"}}
        >
            <InfoService
                className={!isMobile ? styles.container2 : ''}
                topTitle={'Replace Your Cabinet Doors with '}
                title={siteConfig.services[1]}
                subtitle={'Custom-made Doors & Drawer Fronts'}
                description={`If your cabinet doors and drawer fronts require a refresh, our team can manufacture new cabinet doors in-house. 
                We ensure the new elements seamlessly blend with your existing kitchen, providing an affordable and efficient upgrade.`}
            />

            <img src={ourServices2} alt="Service 2" className={styles.services__container__image}/>
        </div>

        <div className={styles.services__container}>
            <img src={ourServices3} alt="Service 3" className={styles.services__container__image}/>

            <InfoService
                className={!isMobile ? styles.container3 : ''}
                topTitle={'Renew Your Peeling Cabinet Doors with'}
                title={siteConfig.services[2]}
                subtitle={'Nationwide Shipping'}
                description={`We are one of very few cabinet refacing companies who can do this service at our workshop here in West Chicago, 
                without disrupting your daily routine. Just ship your peeling or delaminating doors and fronts and get them back updated in less time than ordering new ones. 
                We offer 48h repairs for Illinois residents.`}
            />
        </div>
    </section>)
}

export default OurServices