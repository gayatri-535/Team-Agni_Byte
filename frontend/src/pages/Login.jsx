import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Login() {

  const { register, handleSubmit, formState: { errors } } = useForm();
  const { handleLogin, loading, error } = useAuth();

  return (
    <main className="auth-screen">
      <section className="auth-copy">
        <p className="eyebrow">Green CSJMU</p>
        <h1>Campus complaints, handled clearly.</h1>
        <p>Login to submit reports, track progress, and stay updated with the campus response team.</p>
      </section>

      <form onSubmit={handleSubmit(handleLogin)} className="auth-card">
        <div>
          <p className="eyebrow">Welcome back</p>
          <h2>Login</h2>
        </div>
        {error && <div className="error-banner">{error}</div>}
      <input
        type="email"
        placeholder="Email"
        {...register("email")}
      />
      {errors.email && <span className="field-error">Email is required</span>}
      <input
        type="password"
        placeholder="Password"
        {...register("password")}
      />
      {errors.password && <span className="field-error">Password is required</span>}
      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>
        <p className="auth-switch">New here? <Link to="/register">Create an account</Link></p>
      </form>
    </main>
  );
}

export default Login;
