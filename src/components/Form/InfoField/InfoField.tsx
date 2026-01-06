import styles from "../Form.module.scss"
import type {IData} from "../Form.tsx";
import clsx from "clsx";

interface InfoFieldProps {
    name: keyof IData;
    value: string;
    placeholder: string;
    error?: string | null;
    focusedField: keyof IData | null;
    as?: 'input' | 'textarea';
    rows?: number;
    setFocusedField: (field: keyof IData | null) => void;
    setData: React.Dispatch<React.SetStateAction<IData>>;
    onBlurValidate: (field: keyof IData, value: string) => void;
    hasError?: boolean;
}

const InfoField = ({
                       name,
                       value,
                       placeholder,
                       focusedField,
                       setFocusedField,
                       as,
                       rows,
                       setData,
                       onBlurValidate,
                       hasError,
                   }: InfoFieldProps) => {
    const isActive = focusedField === name || value.length > 0;
    const FilledButNoFocused = value.length > 0 && focusedField !== name;
    const Component = as === 'textarea' ? 'textarea' : 'input';

    return (<div
        className={clsx(
            styles.form__fields__inputWrapper,
            as === 'textarea' && styles.form__fields__textarea,
            hasError && styles['form__fields__inputWrapper--error']
        )}
        style={FilledButNoFocused ? {"border": "1px solid #5E5E5E"} : {}}
    >
        {isActive && (
            <label
                className={styles.form__fields__label}
                htmlFor={name}
            >
                {placeholder}
            </label>
        )}

        <Component
            id={name}
            type="text"
            value={value}
            placeholder={isActive ? "" : placeholder}
            rows={as === 'textarea' ? rows : undefined}
            onFocus={() => setFocusedField(name)}
            onBlur={(e) => {
                setFocusedField(null);
                onBlurValidate(name, e.target.value);
            }}
            onChange={(e) =>
                setData(prev => ({...prev, [name]: e.target.value}))
            }
            className={clsx(
                styles.form__fields__input,
                as === 'textarea' && styles.form__fields__textarea__input,
                hasError && styles['form__fields__input--error'])
            }
            style={FilledButNoFocused ? {"color": "#5E5E5E"} : {}}
        />
    </div>)
}

export default InfoField;