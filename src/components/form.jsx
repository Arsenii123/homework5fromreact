import {useActionState, useEffect} from "react";
import './form.css'

function Form() {
    const [state, formAction, isPending] = useActionState(
        async (_prevState, formData) => {
            try {
                const password = formData.get('password');
                const email = formData.get('email');
                const address = formData.get('address');
                const city = formData.get('city');
                const state = formData.get('state');
                const quantity = formData.get('quantity').value;

                const response = await fetch('https://jsonplaceholder.typicode.com/users', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({email, password, address, city, state, quantity}), // перетворення даних форми в JSON-рядок
                });
                const data = await response.json(); // очікування та парсинг відповіді від сервера у форматі JSON
                console.log('Відповідь від API:', data);
                return {success: true, data}; // повернення успішного результату з даними
            } catch (error) {
                console.error('Помилка API:', error);
                return {success: false, error: error.message};
            }
        },
        null // початковий стан, що передається в useActionState
    );
    useEffect(() => {
        if (state) {
            console.log('Стан форми:', state);
        }
    }, [state]);
    return (
        <>
            <form action={formAction} id="makeOrder">
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Print your email address..."
                    required
                    disabled={isPending}
                />
                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter your password..."
                    required
                    disabled={isPending}
                />
                <label htmlFor="address">Address:</label>
                <input
                    type="text"
                    id="address"
                    name="address"
                    placeholder="Enter your address..."
                    required

                    disabled={isPending}
                />
                <label htmlFor="city">City:</label>
                <input
                    type="text"
                    id="city"
                    name="city"
                    placeholder="Enter your city..."
                    required

                    disabled={isPending}
                />
                <label htmlFor="male">Male:</label>
                <input
                    type="radio"
                    id="male"
                    name="state"
                    value="Male"

                    disabled={isPending}
                />
                <label htmlFor="female">Women</label>
                <input
                    type="radio"
                    id="female"
                    name="state"
                    value="Female"
                    disabled={isPending}
                />
                <label htmlFor="dob">Birthday:</label>
                <input
                    type="date"
                    id="dob"
                    name="dob"
                    required

                    disabled={isPending}
                />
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
                <input type="submit" value="Submit" id="isOrder"/>
                <input type="reset" value="Reset" id="isOrder"/>

            </form>

        </>
    )
}

export default Form