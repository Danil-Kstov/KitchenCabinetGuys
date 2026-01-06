import gallery1Before from "../../assets/images/gallery/gallery1_before.png";
import gallery1After from "../../assets/images/gallery/gallery1_after.png";
import previous from "../../assets/images/icons/previous.svg";
import next from "../../assets/images/icons/next.svg";
import styles from "./Gallery.module.scss"

const Gallery = () => (
    <section className={styles.gallery} id="gallery">
        <div className={styles.gallery__info}>
            <h1 className={styles.gallery__info__title}>Gallery</h1>
            <div className={styles.gallery__info__rightColumn}>
                <p className={styles.gallery__info__rightColumn__text}>
                    Browse our gallery to see before and after photos of our previous cabinet refacing
                    projects. Our transformative work speaks for itself.
                </p>
                <button className={styles.gallery__info__btn}>
                    Browse The Gallery
                </button>
            </div>
        </div>

        <div className={styles.gallery__images}>
            <div className={styles.gallery__images__container}>
                <img className={styles.gallery__images__image} src={gallery1Before} alt="gallery before"/>
                <span className={styles.gallery__images__badge}>Before</span>
            </div>
            <div className={styles.gallery__images__container}>
                <img className={styles.gallery__images__image} src={gallery1After} alt="gallery after"/>
                <span className={styles.gallery__images__badge}>After</span>
            </div>
        </div>

        <div className={styles.gallery__clicks}>
            <a className={styles.gallery__clicks__link} href={"#"}>View The Project</a>
            <div className={styles.gallery__clicks__btns}>
                <button className={styles.gallery__clicks__btn}>
                    <img src={previous} alt="previous"/>
                </button>
                <button className={styles.gallery__clicks__btn}>
                    <img src={next} alt="next"/>
                </button>
            </div>
        </div>
    </section>
)

export default Gallery;