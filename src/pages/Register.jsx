import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const RegisterSchema = Yup.object({
  name: Yup.string()
  .trim()
  .required("Name required")
  .test(
    "not-only-spaces",
    "name cannot be only spaces",
  (value)=> value && value.trim().length > 0
  ),

  email: Yup.string().email("Invalid email")
  .required("Email required"),

  password: Yup.string().min(6, "Min 6 characters")
  .required("Password required"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password required"),
});

function Register(){
  const { register } = useAuth();
  const navigate = useNavigate(); 

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <Formik
        initialValues={{ name: "", email: "", password: "", confirmPassword: "" }}
        validationSchema={RegisterSchema}
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          try {
            await register(values.name, values.email, values.password);
            alert("Registered successfully!");
            resetForm();
            navigate("/login");
          } catch (err) {
            alert(err.message);
          }
          setSubmitting(false);
        }}
      >
        {({ isSubmitting }) => (
          <Form className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md space-y-6 border border-slate-200">
            <h2 className="text-4xl font-extrabold text-sky-500 text-center tracking-wide">
              Create Account
            </h2>
            <p className="text-center text-gray-500 text-sm">
              Join Watchly and start your journey 
            </p>

            
            <div className="space-y-1">
              <Field
                name="name"
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition shadow-sm"
              />
              <ErrorMessage name="name" component="p" className="text-red-500 text-xs ml-1" />
            </div>

    
            <div className="space-y-1">
              <Field
                name="email"
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition shadow-sm"
              />
              <ErrorMessage name="email" component="p" className="text-red-500 text-xs ml-1" />
            </div>

            
            <div className="space-y-1">
              <Field
                name="password"
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition shadow-sm"
              />
              <ErrorMessage name="password" component="p" className="text-red-500 text-xs ml-1" />
            </div>

          
            <div className="space-y-1">
              <Field
                name="confirmPassword"
                type="password"
                placeholder="Confirm Password"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition shadow-sm"
              />
              <ErrorMessage
                name="confirmPassword"
                component="p"
                className="text-red-500 text-xs ml-1"
              />
            </div>

      
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-lg shadow-md hover:scale-[1.02] hover:shadow-lg transition active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? "Creating..." : "Create Account"}
            </button>

            <p className="text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link to="/login" className="text-sky-500 hover:underline">
                Login
              </Link>
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default Register;
