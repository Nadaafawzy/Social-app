
import { faArrowRight, faCalendarAlt, faEnvelope, faLock, faSpinner, faUser, faVenusMars } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useFormik } from 'formik'
import * as yup from 'yup'
import {  Link, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import FormField from '../ui/FormField/FormField'
import Divider from '../ui/Divider/Divider'
import SocialButtons from '../SocialButtons/SocialButtons'
import axios from 'axios'
import { useState, useRef, useEffect } from 'react'

export default function SignupForm() {
  const[accountIsExist,setAccountIsExist]=useState(null)
  const navigate = useNavigate();
  const toastShownRef = useRef(false);
  
  useEffect(() => {
    return () => {
      toastShownRef.current = false;
    };
  }, []);
  //Validation Schema by Yup To use it With formik
  const passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/
  const signUpSchema = yup.object({
    name: yup.string().required('name is required').min(3, 'name must be at least 3 characters').max(25, `name can't be more than 25 characters`),
    email: yup.string().required('email is required').email('invalid email address'),
    password: yup.string().required('password is required').matches(passwordRegex, 'password must be Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character'),
    rePassword: yup.string().required().oneOf([yup.ref("password"), null], "passwords must match"),
    dateOfBirth: yup.string().required('date of birth is required'),
    gender: yup.string().required('gender is required').oneOf(['male', 'female'], 'please select a valid gender')
  })



  async function handleSubmit(values) {
  if (toastShownRef.current) return;
  toastShownRef.current = true;
  
  try {
    const options={
      method: 'Post',
      url:'https://linked-posts.routemisr.com/users/signup',
      data:values
    }
    const {data} = await axios.request(options)
    
    if (data.message === 'success') {
      toast.success('Your account has been created successfully')
      setTimeout(() => { navigate('/login') }, 3000);
    } else {
      toast.warning(data.message || 'Something went wrong')
    }
  } catch(error) {
    toast.error(error.data?.message || 'An error occurred during signup')
    setAccountIsExist(error.response.data.error)
    toastShownRef.current = false;
  }
}

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      dateOfBirth: '',
      gender: '',
    },
    validationSchema: signUpSchema,
    onSubmit: handleSubmit,
  })

  console.log(formik);


  return <>
    <div className="signup-form bg-gray-100 py-12 min-h-screen flex justify-center items-center">
      <form className='bg-white max-w-lg mx-auto p-10 rounded-xl shadow-lg space-y-5 w-full' onSubmit={formik.handleSubmit}>
        <header className='text-center space-y-2'>
          <h2 className='font-bold text-3xl'>Create account</h2>
          <p>Already have an account? <Link className='text-blue-400' to={"/login"}>Log in</Link></p>
        </header>
        <SocialButtons/>
        <Divider/>
        <div className="form-controls space-y-4">
          <FormField
            elementType={'input'}
            inputType={'text'}
            icon={faUser}
            name={'name'}
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder={'Enter your full name'}
            id={'name'}
            labelText={'Full Name'}
            error={formik.errors.name}
            touched={formik.touched.name} />
          <FormField
            elementType={'input'}
            inputType={'email'}
            icon={faEnvelope}
            name={'email'}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder={'Enter your email'}
            id={'email'}
            labelText={'Email'}
            error={formik.errors.email}
            touched={formik.touched.email} 
            isExistError={accountIsExist} />
          <FormField
            elementType={'input'}
            inputType={'password'}
            icon={faLock}
            name={'password'}
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder={'Enter your password'}
            id={'password'}
            labelText={'Password'}
            error={formik.errors.password}
            touched={formik.touched.password} />

          <FormField
            elementType={'input'}
            inputType={'password'}
            icon={faLock}
            name={'rePassword'}
            value={formik.values.rePassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder={'Enter your password'}
            id={'rePassword'}
            labelText={'Confirm Password'}
            error={formik.errors.rePassword}
            touched={formik.touched.rePassword} />
          <div className='flex gap-4 items-center *:grow'>
            <FormField
              elementType={'input'} inputType={'date'} icon={faCalendarAlt} name={'dateOfBirth'} value={formik.values.dateOfBirth} onChange={formik.handleChange} onBlur={formik.handleBlur} id={'dateOfBirth'} labelText={'Date of Birth'} error={formik.errors.dateOfBirth} touched={formik.touched.dateOfBirth} />
            <FormField
              elementType={'select'} className={'pb-2'} labelText={'Gender'} icon={faVenusMars} name={'gender'} value={formik.values.gender} onChange={formik.handleChange} onBlur={formik.handleBlur} id={'gender'}
              options={[{ text: 'Select Your Gender' }, { text: 'Male', value: 'male' }, { text: 'Female', value: 'female' }]}
            />
          </div>
        </div>
        <button type="submit" disabled={!(formik.isValid && formik.dirty) || formik.isSubmitting} className='disabled:cursor-not-allowed w-full bg-linear-to-r from-blue-600 to-blue-400 border-none font-bold text-white py-3 rounded-xl hover:scale-105 transition-transform duration-200 disabled:bg-linear-to-r disabled:from-gray-500 disabled:to-gray-400'>
          {formik.isSubmitting ? <> <span className='mr-1'>Creating your account</span>
            <FontAwesomeIcon icon={faSpinner} spin />
          </> : <>
            <span className='mr-1'>Create Account</span>
            <FontAwesomeIcon icon={faArrowRight} />
          </>}
        </button>
      </form>
    </div>
  </>
}
