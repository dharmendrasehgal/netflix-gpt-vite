import { useState } from "react"
import Header from "./Header"

const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true)
    const toggleSigninForm = () => {
        setIsSignInForm(!isSignInForm);
    }
  return (
    <div className="">
        <Header />
        <div className="absolute">
            <img src="https://assets.nflxext.com/ffe/siteui/vlv3/3e930738-382a-40ff-ab25-94d9e4955206/web/IN-en-20261221-TRIFECTA-perspective_30475b52-5a55-4a74-a2cd-92316e3ef0dd_large.jpg"
                alt="POC's Brand"
                className="" />
            <form className="w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80">
                <h1 className="font-bold text-3x1 py-4">
                    { isSignInForm ? "Sign In" : "Sign Up"}
                </h1>

                {!isSignInForm && (
                    <input type="text" placeholder="Full-Name" className="p-4 my-4 w-full bg-gray-700" />
                )}
                <input type="text" placeholder="Email Address" className="p-4 my-4 w-full bg-gray-700" />
                <input type="password" placeholder="Password" className="p-4 my-4 w-full bg-gray-700" />

                <button className="p-4 my-6 bg-red-700 w-full rounded-lg">
                    { isSignInForm ? "Sign In" : "Sign Up"}
                </button>

                <p className="py-4 cursor-pointer" onClick={toggleSigninForm}>
                    { isSignInForm ? "New to Netflix? Sign Up Now" : "Already registred? Sign In Now"}
                </p>
            </form>
        </div>
    </div>
  )
}

export default Login