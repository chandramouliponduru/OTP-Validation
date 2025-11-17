import './App.css'
import OtpInput from './otp/OtpInput'

function App() {

  return (
    <h1>
      <OtpInput onSubmit={(otp) => console.log(otp)}/>
    </h1>
  )
}

export default App