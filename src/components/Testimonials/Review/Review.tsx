import star from "../../../assets/images/icons/star.svg"
import styles from './Review.module.scss'

interface ReviewProps {
    rating: 1 | 2 | 3 | 4 | 5,
    text: string,
    user: string
}

const Review = ({ rating, text, user }: ReviewProps) => (
    <div className={styles.review}>
        <div className={styles.review__rating}>
            {Array.from({ length: rating }).map((_, index) => (
                <img className={styles.review__rating__star}
                     key={index}
                     src={star} alt="star" />
            ))}
        </div>

        <p className={styles.review__text}>
            {text}
        </p>

        <p className={styles.review__user}>
            {user}
        </p>
    </div>
)

export default Review;