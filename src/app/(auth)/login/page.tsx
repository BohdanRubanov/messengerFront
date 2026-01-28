import { AuthForm } from "@/widgets/AuthForm/ui/AuthForm";
import styles from "./page.module.scss";

export default function LoginPage() {
	return (
		<main className={styles.pageContainer}>
			<AuthForm type="login" />
		</main>
	);
}
