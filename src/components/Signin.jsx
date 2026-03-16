import { useState } from "react";
import { CustomInput } from "./CustomInput/CustomInput";
import "./AuthForms.css";

export const Signin = ({ onSubmit }) => {
	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (onSubmit) {
			onSubmit(formData);
		}
		console.log("Signin data:", formData);
	};

	return (
		<form className="auth-form" onSubmit={handleSubmit}>
			<h2>Вход</h2>

			<CustomInput
				type="email"
				name="email"
				label="Email"
				placeholder="your@email.com"
				value={formData.email}
				onChange={handleChange}
				required
				withAsterisk
				size="md"
				radius="md"
				variant="default"
			/>

			<CustomInput
				type="password"
				name="password"
				label="Пароль"
				placeholder="Введите пароль"
				value={formData.password}
				onChange={handleChange}
				required
				withAsterisk
				size="md"
				radius="md"
				variant="default"
			/>

			<button type="submit" className="auth-button">
				Войти
			</button>
		</form>
	);
};
