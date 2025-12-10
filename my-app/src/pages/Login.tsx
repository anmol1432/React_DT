import { useEffect } from "react";
import { useNavigate } from "react-router";

const Login = () => {
	const BACKEND_URL = "http://localhost:5000/api/sessions";
	const navigate = useNavigate()
  const handleGoogleLogin = () => {
    // Handle Google login logic
		window.location.href = `${BACKEND_URL}/oauth/google`;
  };

	useEffect(()=>{
		if (localStorage.getItem("auth_token")) {
			navigate('/dashboard')
		}
	})

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-10 rounded-lg shadow-lg text-center">
        <h1 className="mb-8 text-3xl font-bold text-gray-800">Welcome Back!</h1>
        <button
          onClick={handleGoogleLogin}
          className="bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 px-6 rounded-md text-lg flex items-center justify-center gap-3 shadow-md transition-colors duration-300"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/2048px-Google_%22G%22_logo.svg.png"
            alt="Google logo"
            className="w-5 h-5"
          />
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
