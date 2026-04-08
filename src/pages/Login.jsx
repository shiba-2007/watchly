import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";

const LoginSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email required"),
  password: Yup.string().required("Password required"),
});

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  
  const from = location.state?.from || "/";

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={LoginSchema}
        onSubmit={async (values, { setSubmitting, setStatus }) => {
  try {
    await login(values.email, values.password);

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser.role === "admin") {
      navigate("/admin", { replace: true });
    } else {
      navigate(from, { replace: true });
    }
  } catch (err) {
    setStatus(err.message);
  } finally {
    setSubmitting(false);
  }
}}
 >
        

  {({ isSubmitting, status }) => (
          <Form className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md space-y-6 border border-slate-200">
            <h2 className="text-4xl font-bold text-sky-500 text-center">
              Login
            </h2>

          
            <div className="space-y-1">
              <Field
                name="email"
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
              <ErrorMessage
                name="email"
                component="p"
                className="text-red-500 text-xs ml-1"
              />
            </div>

            
            <div className="space-y-1">
              <Field
                name="password"
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
              <ErrorMessage
                name="password"
                component="p"
                className="text-red-500 text-xs ml-1"
              />
            </div>

            
            {status && (
              <p className="text-red-600 text-sm text-center">{status}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-lg shadow-md hover:scale-[1.02] transition disabled:opacity-50"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>

             <p className="text-center text-sm text-gray-500">
              Create  Account?{" "}
              <Link to="/register" className="text-sky-500 hover:underline">
                Register
              </Link>
            </p>

          </Form>
        )}
      </Formik>
    </div>
  );
}

export default Login;
