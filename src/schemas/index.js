import * as yup from "yup";

const passwordRules = /^(?=.*\d|.*\W)(?=.*[A-Z])(?=.*[a-z]).{8,}$/;
export const basicSchema = yup.object().shape({
    email:yup.string().email("Please enter a valid email").required(),
    age:yup.number().positive().integer("Please enter a age").required(),
    password:yup.string().min(5).matches(passwordRules, {message : "Please create  a strong password"}).required("Please create  a strong password"),
    confirmPassword:yup.string().oneOf([yup.ref('password'), null], "Password must be match").required("Required"),

})
