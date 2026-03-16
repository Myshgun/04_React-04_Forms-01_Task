import { useState } from "react";
import { CustomInput } from "./CustomInput/CustomInput";
import "./AuthForms.css";

export const Signup = ({ onSubmit }) => {
	const [formData, setFormData] = useState({
		name: "",
		nick: "",
		email: "",
		gender: "",
		password: "",
		confirmPassword: "",
	});

	const [errors, setErrors] = useState({});

	const handleChange = (e) => {
		const { name, value, type } = e.target;

		if (type === "radio") {
			setFormData((prev) => ({
				...prev,
				[name]: value,
			}));
		} else {
			setFormData((prev) => ({
				...prev,
				[name]: value,
			}));
		}

		if (errors[name]) {
			setErrors((prev) => ({
				...prev,
				[name]: "",
			}));
		}
	};

	const validateForm = () => {
		const newErrors = {};

		if (!formData.name.trim()) {
			newErrors.name = "Имя обязательно";
		}

		if (!formData.nick.trim()) {
			newErrors.nick = "Ник обязателен";
		} else if (formData.nick.includes(" ")) {
			newErrors.nick = "Ник не должен содержать пробелы";
		}

		if (!formData.email.trim()) {
			newErrors.email = "Email обязателен";
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "Некорректный email";
		}

		if (!formData.gender) {
			newErrors.gender = "Выберите пол";
		}

		if (!formData.password) {
			newErrors.password = "Пароль обязателен";
		} else if (formData.password.length < 6) {
			newErrors.password = "Пароль должен быть минимум 6 символов";
		}

		if (formData.password !== formData.confirmPassword) {
			newErrors.confirmPassword = "Пароли не совпадают";
		}

		return newErrors;
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		const newErrors = validateForm();

		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors);
			return;
		}

		const { confirmPassword, ...submitData } = formData;

		if (onSubmit) {
			onSubmit(submitData);
		}
		console.log("Signup data:", submitData);
	};

	return (
		<form className="auth-form" onSubmit={handleSubmit}>
			<h2>Регистрация</h2>

			<CustomInput
				name="name"
				label="Имя"
				placeholder="Иван Иванов"
				value={formData.name}
				onChange={handleChange}
				error={errors.name}
				withAsterisk
				size="md"
				radius="md"
				variant="default"
			/>

			<CustomInput
				name="nick"
				label="Ник"
				placeholder="username"
				icon="@"
				value={formData.nick}
				onChange={handleChange}
				error={errors.nick}
				withAsterisk
				size="md"
				radius="md"
				variant="default"
				description="Ваш уникальный никнейм"
			/>

			<CustomInput
				type="email"
				name="email"
				label="Почта"
				placeholder="your@email.com"
				value={formData.email}
				onChange={handleChange}
				error={errors.email}
				withAsterisk
				size="md"
				radius="md"
				variant="default"
			/>

			<div className="radio-group">
				<label className="radio-label">
					Пол {<span className="asterisk">*</span>}
				</label>
				<div className="radio-options">
					<label className="radio-option">
						<input
							type="radio"
							name="gender"
							value="male"
							checked={formData.gender === "male"}
							onChange={handleChange}
						/>
						<span>Мужской</span>
					</label>
					<label className="radio-option">
						<input
							type="radio"
							name="gender"
							value="female"
							checked={formData.gender === "female"}
							onChange={handleChange}
						/>
						<span>Женский</span>
					</label>
				</div>
				{errors.gender && (
					<p className="error-message">{errors.gender}</p>
				)}
			</div>

			<CustomInput
				type="password"
				name="password"
				label="Пароль"
				placeholder="Минимум 6 символов"
				value={formData.password}
				onChange={handleChange}
				error={errors.password}
				withAsterisk
				size="md"
				radius="md"
				variant="default"
			/>

			<CustomInput
				type="password"
				name="confirmPassword"
				label="Повторите пароль"
				placeholder="Введите пароль ещё раз"
				value={formData.confirmPassword}
				onChange={handleChange}
				error={errors.confirmPassword}
				withAsterisk
				size="md"
				radius="md"
				variant="default"
			/>

			<button type="submit" className="auth-button">
				Зарегистрироваться
			</button>
		</form>
	);
};
