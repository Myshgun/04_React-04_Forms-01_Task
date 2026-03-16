import classes from "./CustomInput.module.css";

export const CustomInput = ({
	placeholder,
	label,
	description,
	error,
	icon,
	variant = "default",
	radius = "md",
	size = "md",
	disabled = false,
	withAsterisk = false,
}) => {
	const getRadiusClass = () => {
		switch (radius) {
			case "xs":
				return classes.radiusXs;
			case "sm":
				return classes.radiusSm;
			case "md":
				return classes.radiusMd;
			case "lg":
				return classes.radiusLg;
			case "xl":
				return classes.radiusXl;
			default:
				return classes.radiusMd;
		}
	};

	const getSizeClass = () => {
		switch (size) {
			case "xs":
				return classes.sizeXs;
			case "sm":
				return classes.sizeSm;
			case "md":
				return classes.sizeMd;
			case "lg":
				return classes.sizeLg;
			case "xl":
				return classes.sizeXl;
			default:
				return classes.sizeMd;
		}
	};

	const getVariantClass = () => {
		switch (variant) {
			case "default":
				return classes.variantDefault;
			case "filled":
				return classes.variantFilled;
			case "unstyled":
				return classes.variantUnstyled;
			default:
				return classes.variantDefault;
		}
	};

	const getPaddingLeftClass = () => {
		if (!icon) return "";

		switch (size) {
			case "xs":
				return classes.withIconXs;
			case "sm":
				return classes.withIconSm;
			case "md":
				return classes.withIconMd;
			case "lg":
				return classes.withIconLg;
			case "xl":
				return classes.withIconXl;
			default:
				return classes.withIconMd;
		}
	};

	return (
		<div className={classes.wrapper}>
			{label && (
				<label className={classes.label}>
					{label}
					{withAsterisk && (
						<span className={classes.asterisk}> *</span>
					)}
				</label>
			)}

			{description && (
				<p className={classes.description}>{description}</p>
			)}

			<div className={classes.inputWrapper}>
				{icon && <div className={`${getSizeClass()}`}>{icon}</div>}

				<input
					type="text"
					placeholder={placeholder}
					disabled={disabled}
					className={`${classes.input} ${getVariantClass()} ${getRadiusClass()} ${getSizeClass()} ${getPaddingLeftClass()} ${error ? classes.error : ""} ${disabled ? classes.disabled : ""}`}
				/>
			</div>

			{error && <p className={classes.errorMessage}>{error}</p>}
		</div>
	);
};
