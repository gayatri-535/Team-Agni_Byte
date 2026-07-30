import { useForm } from "react-hook-form";
import { useState } from "react";
import { Link } from "react-router-dom";
import { registerRequest } from "../../services/authService";


function Register() {

  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
 

  const handleRegister = async (data) => {
    setLoading(true);
    setError(null);
    setMessage(null);
    
    try {
      const res = await registerRequest(data);
      setMessage(res.data.data);
      console.log("Registration successful:", res.data);
      reset();
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };


  return (
    <main className="auth-screen">
      <section className="auth-copy">
        <p className="eyebrow">Join Green CSJMU</p>
        <h1>Report campus issues with better context.</h1>
        <p>Create an account to submit complaints with location, priority, and updates in one place.</p>
      </section>

      <form className="auth-card" onSubmit={handleSubmit(handleRegister)}>
        <div>
          <p className="eyebrow">Create account</p>
          <h2>Register</h2>
        </div>
          {error && <div className="error-banner">{error}</div>}
          {message && <div className="success-banner">{message}</div>}
          <input
            type="fullname"
            placeholder="Full Name"
            {...register("fullname")}
            />
          {errors.fullname && <span className="field-error">Full Name is required</span>}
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
          <label>
            <span>Role</span>
          <select {...register("role")}>
            <option value="student">student</option>
            <option value="admin">admin</option>
          </select>
          </label>
          {errors.role && <span className="field-error">Role is required</span>}

          <input
            placeholder="Department (required for admin)"
            {...register("department")}
          />
          
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
          <p className="auth-switch">Already registered? <Link to="/login">Login</Link></p>
        </form>
    </main>
  );
}

export default Register;
