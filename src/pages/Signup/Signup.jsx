import AuthHero from '../../components/AuthHero/AuthHero'
import SignupForm from '../../components/SignupForm/SignupForm'

export default function Signup() {
  return <>
  <main>
    <div className='grid lg:grid-cols-2'>
      {/* Left Side: SignUp Hero */}
      <AuthHero title={{normal:"connect with", highlight:"amazing people"}} description="Join our community and start building meaningful connections today."/>
      {/* Right Side: SignUp Form */}
      <SignupForm/>
    </div>
  </main>
  </>
}
