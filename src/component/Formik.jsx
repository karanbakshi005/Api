import React from "react";
import { useFormik } from "formik";
import { basicSchema } from "../schemas";
  
const onSubmit = async (values, actions) => {
  console.log(values);
  console.log(actions);
  console.log("submitted");
  await new Promise((resolve) => setTimeout(resolve, 1000));
  actions.resetForm();
};

const SimpleForm = () => {
  const { values, handleBlur, touched, isSubmitting, errors, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        email: "",
        age: "",
        password: "",
        confirmPassword: "",
      },
      validationSchema: basicSchema,
      onSubmit,
    });
  console.log(errors);
  return (
    <div className="m-4">
      <form onSubmit={handleSubmit} autoComplete="off">
        <label htmlFor="email">Email:</label>
        <input
          value={values.email}
          id="email"
          type="email"
          onChange={handleChange}
          placeholder="Enter your email"
          onBlur={handleBlur}
          className={errors.email && touched.email ? "input-error" : ""}
        />
        {errors.email && touched.email && (
          <p className="error">{errors.email}</p>
        )}
        <label htmlFor="email">age:</label>
        <input
          value={values.age}
          type="number"
          id="age"
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your age"
          className={errors.age && touched.age ? "input-error" : ""}
        />
        {errors.age && touched.age && <p className="error">{errors.age}</p>}
        <label htmlFor="email">password:</label>
        <input
          value={values.password}
          id="password"
          type="password"
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your password"
          className={errors.password && touched.password ? "input-error" : ""}
        />
        {errors.password && touched.password && (
          <p className="error">{errors.password}</p>
        )}

        <label htmlFor="email">Confirm-password:</label>
        <input
          value={values.confirmPassword}
          id="confirmPassword"
          onChange={handleChange}
          type="password"
          onBlur={handleBlur}
          placeholder="Enter your password"
          className={
            errors.confirmPassword && touched.confirmPassword
              ? "input-error"
              : ""
          }
        />
        {errors.confirmPassword && touched.confirmPassword && (
          <p className="error">{errors.confirmPassword}</p>
        )}
        <button disabled={isSubmitting } type="submit">Submit</button>
      </form>
    </div>
  );
};

export default SimpleForm;
