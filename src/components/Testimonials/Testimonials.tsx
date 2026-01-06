import Review from "./Review/Review.tsx";
import useIsMobile from "../../hooks/useIsMobile.ts";
import {useState} from "react";
import previous from "../../assets/images/icons/dark-previous.svg";
import next from "../../assets/images/icons/dark-next.svg";
import styles from './Testimonials.module.scss';

interface IReview {
    name: string;
    text: string;
    rating: 1 | 2 | 3 | 4 | 5;
}

const reviews: IReview[] = [
    {
        name: 'Christopher Torre',
        text: `THE Kitchen Cabinet Guys ARE GREAT! HIGHLY RECOMMENDED! I found them on the Web (Google Search) 
                and filled out a "Contact" form on a Sat. I couldn't believe that Andrei called me on Sunday morn. 
                - I told my wife "I already like these guys!".`,
        rating: 5
    },
    {
        name: 'Michael Jason',
        text: `Andre and the team @ Kitchen Cabinet Guys LLC did a stunning transformation of my family’s kitchen. 
        Our realtor said we easily increased the value of our home by $30k for less than a third of the cost. 
        If anyone is considering a new kitchen,`,
        rating: 5
    },
    {
        name: 'Christopher Torre',
        text: `THE Kitchen Cabinet Guys ARE GREAT! HIGHLY RECOMMENDED! I found them on the Web (Google Search) 
                and filled out a "Contact" form on a Sat. I couldn't believe that Andrei called me on Sunday morn. 
                - I told my wife "I already like these guys!".`,
        rating: 5
    }
]

export const Testimonials = () => {
    const [currentReview, setCurrentReview] = useState(0);
    const isMobile = useIsMobile();
    const totalReviews = reviews.length;

    const handleNext = () => {
        setCurrentReview((prev) => (prev + 1) % totalReviews);
    };

    const handlePrev = () => {
        setCurrentReview((prev) =>
            (prev - 1 + totalReviews) % totalReviews
        );
    };

    return (<section className={styles.testimonials} id="testimonials">
        <div className={styles.testimonials__topContainer}>
            <h2 className={styles.testimonials__topContainer__title}>
                Testimonials
            </h2>
            <p className={styles.testimonials__topContainer__description}>
                Read what our satisfied clients say about their experience with Kitchen Cabinet Guys
                and the quality of our work.
            </p>
        </div>

        <div className={styles.testimonials__reviews}>
            {isMobile ? (
                <>
                    <Review
                        rating={reviews[currentReview].rating}
                        text={reviews[currentReview].text}
                        user={reviews[currentReview].name}
                    />

                    <div className={styles.testimonials__reviews__btns}>
                        <button
                            className={styles.testimonials__reviews__btn}
                            onClick={handlePrev}
                        >
                            <img src={previous} alt="previous"/>
                        </button>

                        <button
                            className={styles.testimonials__reviews__btn}
                            onClick={handleNext}
                        >
                            <img src={next} alt="next"/>
                        </button>
                    </div>
                </>
            ) : (
                reviews.map((review, index) => (
                    <Review
                        key={index}
                        rating={review.rating}
                        text={review.text}
                        user={review.name}
                    />
                ))

            )}
        </div>
    </section>)
}