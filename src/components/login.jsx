import { Field, Form, Formik, ErrorMessage } from "formik";
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { AuthContext } from "../contexts/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext); // ✅ Fixed: moved above handleSubmit

  const initialValues = {
    name: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  };

  const handleSubmit = (values) => {
    setUser({ ...values }); // ✅ Fixed: setUser now defined before use
    navigate("/home");
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    username: Yup.string()
      .matches(/^\S*$/, "Username must not contain spaces")
      .required("Username is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(/[A-Z]/, "Password must contain one uppercase letter")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Confirm password is required"),
  });

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Image Section */}
      <div className="hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="register"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Form Section */}
      <div className="flex items-center justify-center bg-gray-100 px-4 py-10">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
          <div className="text-center mb-6">
            <div className="text-4xl mb-2">🛍️</div>
            <h2 className="text-2xl font-bold">Create Account</h2>
            <p className="text-gray-500 text-sm mt-1">Join us and start shopping</p>
          </div>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            <Form className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                <Field
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 p-2 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Email</label>
                <Field
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 p-2 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Username</label>
                <Field
                  name="username"
                  type="text"
                  placeholder="Enter username"
                  className="w-full border border-gray-300 p-2 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage name="username" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Password</label>
                <Field
                  name="password"
                  type="password"
                  placeholder="Min. 8 characters"
                  className="w-full border border-gray-300 p-2 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700">Confirm Password</label>
                <Field
                  name="confirmPassword"
                  type="password"
                  placeholder="Re-enter password"
                  className="w-full border border-gray-300 p-2 rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage name="confirmPassword" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 cursor-pointer transition font-semibold mt-2"
              >
                Register & Start Shopping
              </button>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default Login;
