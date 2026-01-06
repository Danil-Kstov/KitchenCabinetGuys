import formKitchen from '../../assets/images/form/form_kitchen.png';
import downArrow from '../../assets/images/icons/down-arrow.svg';
// import clip from '../../assets/images/icons/clip.svg';
import {useRef, useState} from "react";
import siteConfig from "../../../config/site.config.ts";
import useIsMobile from "../../hooks/useIsMobile.ts";
import styles from './Form.module.scss';
import InfoField from "./InfoField/InfoField.tsx";

export interface IData {
    firstName: string,
    lastName: string,
    email: string,
    phone: string,
    address: string,
    service: string,
    message: string
}

const validators: Partial<Record<keyof IData, (v: string) => boolean>> = {
    firstName: (v) => /^[a-zA-Z\s'-]+$/.test(v),
    lastName: (v) => /^[a-zA-Z\s'-]+$/.test(v),
    phone: (v) => /^[0-9+()\-\s]+$/.test(v),
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
};

const Form = () => {
    const [data, setData] = useState<IData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        service: '',
        message: ''
    });
    const [focusedField, setFocusedField] = useState<keyof IData | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formWidth, setFormWidth] = useState('auto');
    const [errors, setErrors] = useState<
        Partial<Record<keyof IData, boolean>>
    >({});
    const formRef = useRef(null);
    const isMobile = useIsMobile();
    const isActiveSelect = focusedField === "service" || (data.service !== '' && data.service !== 'Select Service');
    const hasErrors = Object.values(errors).some(Boolean);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formRef.current) {
            setFormWidth(formRef.current.offsetWidth + 'px');
        }
        setIsSubmitted(true);
    }

    const handleBlur = (field: keyof IData, value: string) => {
        if (!value.trim()) {
            setErrors(prev => ({...prev, [field]: false}));
            return;
        }

        const isValid = validators[field]?.(value) ?? true;

        setErrors(prev => ({...prev, [field]: !isValid}));
    };

    return (
        <section className={styles.form} id="form">
            {!isMobile && <img className={styles.form__image}
                               src={formKitchen}
                               alt="form_kitchen"/>}

            {!isSubmitted
                ? (<div className={styles.form__container}
                        ref={formRef}
                        style={{width: formWidth}}
                >
                    <h1 className={styles.form__container__title}>
                        Take the First Step Towards Your Kitchen Makeover
                    </h1>

                    <p className={styles.form__container__text}>
                        Ready to transform your kitchen? Contact us today to get started with your free estimate!
                    </p>

                    <div className={styles.form__fields}>
                        <div className={styles.form__fields__row}>
                            <InfoField
                                name="firstName"
                                value={data.firstName}
                                placeholder="First Name"
                                focusedField={focusedField}
                                setFocusedField={setFocusedField}
                                setData={setData}
                                onBlurValidate={handleBlur}
                                hasError={errors.firstName}
                            />

                            <InfoField
                                name="lastName"
                                value={data.lastName}
                                placeholder="Last Name"
                                focusedField={focusedField}
                                setFocusedField={setFocusedField}
                                setData={setData}
                                onBlurValidate={handleBlur}
                                hasError={errors.lastName}
                            />
                        </div>

                        <div className={styles.form__fields__row}>
                            <InfoField
                                name="email"
                                value={data.email}
                                placeholder="Email"
                                focusedField={focusedField}
                                setFocusedField={setFocusedField}
                                setData={setData}
                                onBlurValidate={handleBlur}
                                hasError={errors.email}
                            />

                            <InfoField
                                name="phone"
                                value={data.phone}
                                placeholder="Phone"
                                focusedField={focusedField}
                                setFocusedField={setFocusedField}
                                setData={setData}
                                onBlurValidate={handleBlur}
                                hasError={errors.phone}
                            />
                        </div>

                        <InfoField
                            name="address"
                            value={data.address}
                            placeholder="Address"
                            focusedField={focusedField}
                            setFocusedField={setFocusedField}
                            setData={setData}
                            onBlurValidate={handleBlur}
                        />

                        <div className={styles.form__fields__select}>
                            <select
                                id="service"
                                className={styles.form__fields__select__field}
                                value={data.service}
                                onFocus={() => setFocusedField("service")}
                                onBlur={(e) => {
                                    setFocusedField(null);
                                }}
                                onChange={(e) =>
                                    setData(prev => ({...prev, service: e.target.value}))
                                }
                                style={data.service ? {"border": "1px solid #5E5E5E"} : {}}
                            >
                                <option
                                    value=""
                                    onClick={(e) => {setFocusedField(null)}}
                                >
                                    Select Service
                                </option>

                                {siteConfig.services.map((service) => (
                                    <option key={service} value={service}>{service}</option>
                                ))}
                            </select>

                            <img className={styles.form__fields__select__arrow}
                                 src={downArrow}
                                 alt="down arrow"
                            />
                        </div>

                        <InfoField
                            name="message"
                            value={data.message}
                            placeholder="Message"
                            as="textarea"
                            rows={5}
                            focusedField={focusedField}
                            setFocusedField={setFocusedField}
                            setData={setData}
                            onBlurValidate={handleBlur}
                        />

                        {/*<div className={styles.form__container__fields__upload}>*/}
                        {/*    <div className={styles.form__container__fields__upload__top}>*/}
                        {/*        <span className={styles.form__container__fields__upload__title}>*/}
                        {/*            <a href={"#"}>Upload</a> Your Picture*/}
                        {/*        </span>*/}
                        {/*        <img className={styles.form__container__fields__upload__clip}*/}
                        {/*             src={clip}*/}
                        {/*             alt="clip"*/}
                        {/*        />*/}
                        {/*    </div>*/}

                        {/*    <p className={styles.form__container__fields__upload__subtitle}>*/}
                        {/*        *We request your picture for a correct estimate*/}
                        {/*    </p>*/}
                        {/*</div>*/}

                        <button className={styles.form__fields__btn}
                                disabled={hasErrors}
                                onClick={handleSubmit}>
                            Get Free Estimate
                        </button>
                    </div>
                </div>)

                : (<div className={styles.form__container}
                        style={{width: formWidth}}>
                    <h1 className={styles.form__container__title}>
                        Thank You!
                    </h1>
                    <p className={styles.form__container__text}>
                        Your message has been submitted
                    </p>
                </div>)}
        </section>
    )
}

export default Form