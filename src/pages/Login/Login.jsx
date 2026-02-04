import AuthHero from '../../components/AuthHero/AuthHero'
import LoginForm from '../../components/LoginForm/LoginForm'

export default function Login() {
  return <>
  <main>
    <div className='grid lg:grid-cols-2'>
      {/* Left Side: SignUp Hero */}
      <AuthHero title={{normal:"Welcome Back", highlight:"to Social Hub App"}} description="Sign in to your account and continue your journey."/>
      {/* Right Side: SignUp Form */}
      <LoginForm/>
    </div>
  </main>
  </>
}