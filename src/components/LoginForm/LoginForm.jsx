
import { faArrowRight, faEnvelope, faLock, faSpinner} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useFormik } from 'formik'
import * as yup from 'yup'
import {  Link, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import FormField from '../ui/FormField/FormField'
import Divider from '../ui/Divider/Divider'
import SocialButtons from '../SocialButtons/SocialButtons'
import axios from 'axios'
import { useContext, useState, useRef, useEffect } from 'react'
import { AuthContext } from '../../context/Auth.context'


export default function LoginForm() {
//*consume token & setToken from AuthContext
  const [token, setToken] = useContext(AuthContext);
  const[isCorrect,setCorrect]=useState(null)
  const navigate = useNavigate();
  const toastShownRef = useRef(false);
  
  useEffect(() => {
    return () => {
      toastShownRef.current = false;
    };
  }, []);
  
  // Navigate to home when token is set
  useEffect(() => {
    if (token) {
      setTimeout(() => { navigate('/') }, 2000);
    }
  }, [token, navigate]);
  //Validation Schema by Yup To use it With formik
  const passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/
  const loginSchema = yup.object({
    email: yup.string().required('email is required').email('invalid email address'),
    password: yup.string().required('password is required').matches(passwordRegex, 'password must be Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character')
  })



  async function handleSubmit(values) {
  if (toastShownRef.current) return;
  toastShownRef.current = true;
  
  try {
    const options={
      method: 'Post',
      url:'https://linked-posts.routemisr.com/users/signin',
      data:values
    }
    const {data} = await axios.request(options)
    console.log(data);
    
    if (data.message === 'success') {
      toast.success('Welcome Back!')
      setToken(data.token) //*Update token - navigation will be handled by useEffect
    } 
  } catch(error) {
   toast.error(error.data?.message || 'An error occurred during signin')
   setCorrect(error.response.data.error)
   toastShownRef.current = false;
  }
}

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: loginSchema,
    onSubmit: handleSubmit,
  })

  console.log(formik);


  return <>
    <div className="login-form bg-gray-100 py-12 min-h-screen flex justify-center items-center">
      <form className='bg-white max-w-lg mx-auto p-10 rounded-xl shadow-lg space-y-5 w-full' onSubmit={formik.handleSubmit}>
        <header className='text-center space-y-2'>
          <h2 className='font-bold text-3xl'>Login</h2>
          <p>Don't have an account? <Link className='text-blue-400' to={"/signup"}>Sign Up</Link></p>
        </header>
        <SocialButtons/>
        <Divider/>
        <div className="form-controls space-y-4">
          <FormField
            elementType={'input'}
            inputType={'email'}
            icon={faEnvelope}
            name={'email'}
            value={formik.values.email}
            onChange={(e=>{formik.handleChange(e);
            })}
            onBlur={formik.handleBlur}
            placeholder={'Enter your email'}
            id={'email'}
            labelText={'Email'}
            error={formik.errors.email}
            touched={formik.touched.email} />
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
            touched={formik.touched.password}
            wrongPassOrEmail={setCorrect} />
          </div>
          {isCorrect&&<div className=' text-red-500 px-3 py-2 rounded-md'>*{isCorrect}</div>}
        <button type="submit" disabled={!(formik.isValid && formik.dirty) || formik.isSubmitting} className='disabled:cursor-not-allowed w-full bg-linear-to-r from-blue-600 to-blue-400 border-none font-bold text-white py-3 rounded-xl hover:scale-105 transition-transform duration-200 disabled:bg-linear-to-r disabled:from-gray-500 disabled:to-gray-400'>
          {formik.isSubmitting ? <> <span className='mr-1'>signing you in</span>
            <FontAwesomeIcon icon={faSpinner} spin />
          </> : <>
            <span className='mr-1'>Login</span>
            <FontAwesomeIcon icon={faArrowRight} />
          </>}
        </button>
      </form>
    </div>
  </>
}
