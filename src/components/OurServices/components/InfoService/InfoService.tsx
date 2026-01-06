import clsx from "clsx";
import styles from './InfoService.module.scss'

interface InfoServiceProps {
    className?: string,
    topTitle: string,
    title: string,
    subtitle: string,
    description: string
}

const InfoService = ({className, topTitle, title, subtitle, description}: InfoServiceProps) => (
    <div className={clsx(styles.infoService, className)}>
        <h3 className={styles.infoService__label}>
            {topTitle}
        </h3>

        <h2 className={styles.infoService__title}>
            {title}
        </h2>

        <h4 className={styles.infoService__subtitle}>
            {subtitle}
        </h4>

        <p className={styles.infoService__description}>
            {description}
        </p>

        <button className={styles.infoService__btn}>
            Learn More
        </button>
    </div>
)

export default InfoService