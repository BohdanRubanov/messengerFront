import "./Input.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	error?: string;
}

export const Input: React.FC<InputProps> = ({ className, error, ...props }) => {
	return (
		<div
			className={`input ${className || ""} ${error ? "input--error" : ""}`}
		>
			<input className="input__field" {...props} />
			{error && <span className="input__message">{error}</span>}
		</div>
	);
};
