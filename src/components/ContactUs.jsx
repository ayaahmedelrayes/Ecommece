import React from 'react'
import *  as Yup from 'yup';
import {Field , Form ,Formik ,ErrorMessage} from 'formik';
import 'react-phone-number-input/style.css'
import PhoneInput from "react-phone-number-input";
const ContactSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email")
    .required("Email is required"),

  firstName: Yup.string()
    .required("First name is required"),

  lastName: Yup.string()
    .required("Last name is required"),

  message: Yup.string()
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message max is 500 characters")
    .required("Message is required"),
     agree: Yup.boolean()
    .oneOf([true], "You must accept the terms")
});


const ContactUs = () => {
  
      return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg w-125px">

        <h2 className="text-2xl font-bold mb-2">
          Send Us a Message
        </h2>

        <p className="text-gray-500 mb-6">
          Please fill in the form below to get in touch with us.
        </p>

        <Formik
          initialValues={{
            email: "",
            firstName: "",
            lastName: "",
            phone: "",
            message: "",
            agree: false
          }}

          validationSchema={ContactSchema}

          onSubmit={(values, { resetForm }) => {
            console.log(values);
            alert("Message sent successfully!");
            resetForm();
          }}
        >
          {({ setFieldValue, values }) => (

            <Form className="space-y-4">

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <Field
                    name="firstName"
                    placeholder="First Name"
                    className="w-full border p-2 rounded"
                  />
                  <ErrorMessage
                    name="firstName"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div>
                  <Field
                    name="lastName"
                    placeholder="Last Name"
                    className="w-full border p-2 rounded"
                  />
                  <ErrorMessage
                    name="lastName"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

              </div>

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <Field
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    className="w-full border p-2 rounded"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div>

                  <PhoneInput
                    international
                    defaultCountry="EG"
                    value={values.phone}
                    onChange={(value) =>
                      setFieldValue("phone", value)
                    }
                    className="border p-2 rounded w-full"
                  />

                </div>

              </div>

              <div>
                <Field
                  as="textarea"
                  name="message"
                  placeholder="Message"
                  className="w-full border p-2 rounded h-28"
                />

                <ErrorMessage
                  name="message"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>
              <div className="flex items-center gap-2">
  <Field type="checkbox" name="agree" className="w-4 h-4" />

  <label className="text-sm text-gray-600">
    I've read and agree with
    <span className="text-blue-600 cursor-pointer"> Terms of Service </span>
    and
    <span className="text-blue-600 cursor-pointer"> Privacy Policy</span>
  </label>
</div>

<ErrorMessage
  name="agree"
  component="div"
  className="text-red-500 text-sm"
/>

              <button
                type="submit"
                className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
              >
                Submit
              </button>

            </Form>
          )}
        </Formik>

      </div>
    </div>
  );
};




export default ContactUs
