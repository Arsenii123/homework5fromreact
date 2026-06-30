import {useForm} from 'react-hook-form';
import './form.css'

const f = {
    password: '',
    email: '',
    address: '',
    city: '',
    state: '',
    quantity: [],
    dob:''
}

function Form() {
    const {register, handleSubmit,  formState: {errors, isSubmitting}, reset} = useForm({
        defaultValues: f,
        mode: 'onChange'
    });
    const onSubmit = async (data) => {

        try {
            const formData = new FormData();
            Object.entries(data).forEach(([key, value]) => {
                if (key === 'quantity') {
                    value.forEach(lang => formData.append('quantity', lang));
                } else {
                    formData.append(key, value);
                }
            });

            const response = await fetch('https://jsonplaceholder.typicode.com/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({e:data.email,p:data.password}), // перетворення даних форми в JSON-рядок
            });
            if (response.ok) {
                console.log('статус відповіді:', response.status);
                console.log('надійслані дані:', data);
                alert('Дані успішно надіслано!');
                reset(f);
            } else {
                throw new Error('Помилка сервера: ' + response.status);
            }
     // повернення успішного результату з даними
        } catch (error) {
            console.error('Помилка API:', error);
            return {success: false, error: error.message};
        }
    }
    const handleReset = () => {
        reset(f);
    };


    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)} id="makeOrder">
                <label htmlFor="email">Email:</label>
                <input

                    type="email"
                    id="email"
                    name="email"
                    placeholder="Print your email address..."
                    {...register('email',{
                        pattern: {
                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                            message: 'Некоректний формат електронної пошти'
                        }
                    })}

                />
                {errors.email && <p className="incorrect">{errors.email.message}</p>}
                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter your password..."
                    {...register('password', {
                        required: 'Пароль обов’язковий',
                        minLength: {value: 6, message: 'Пароль має містити мінімум 6 символів'},
                        pattern: {
                            value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/,
                            message: 'Пароль має містити літери та цифри'
                        }
                    })}

                />
                {errors.password && <p className="incorrect">{errors.password.message}</p>}
                <label htmlFor="address">Address:</label>
                <input
                    type="text"
                    id="address"
                    name="address"
                    placeholder="Enter your address..."
                    {...register('address', {
                        maxLength: {value: 50, message: 'Назва не повинно перевищувати 50 символів'}
                    })}


                />
                {errors.address && <p className="incorrect">{errors.address.message}</p>}
                <label htmlFor="city">City:</label>
                <input
                    type="text"
                    id="city"
                    name="city"
                    placeholder="Enter your city..."
                    required


                />
                <label htmlFor="male">Male:</label>
                <input
                    type="radio"
                    id="male"
                    name="state"
                    value="Male"
                    {...register('state', {required: 'Виберіть стать'})}

                />


                <label htmlFor="female">Women</label>
                <input
                    type="radio"
                    id="female"
                    name="state"
                    value="Female"
                    {...register('state')}

                />
                {errors.state && <p className="incorrect">{errors.state.message}</p>}
                <label htmlFor="dob">Birthday:</label>
                <input
                    type="date"
                    id="dob"
                    name="dob"
                    {...register('dob', {
                        validate: value => {
                            if (!value) return true;
                            const date = new Date(value);
                            const now = new Date();
                            return date < now || 'Дата народження не може бути в майбутньому';
                        }
                    })}


                />
                {errors.dob && <p className="incorrect">{errors.dob.message}</p>}
                <label htmlFor="quantity">Quantity:</label>

                <select id="quantity" name="quantity" size="1">
                    <option defaultValue>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5</option>
                    <option>6</option>
                    <option>7</option>
                    <option>8</option>
                    <option>9</option>
                    <option>10</option>
                    <option value=">10">10</option>
                </select>
                <input type="submit" value="Submit" id="isOrder"  disabled={isSubmitting}/>
                <input type="reset" value="Reset" id="isOrder" onClick={handleReset}/>

            </form>

        </>
    );
}





export default Form