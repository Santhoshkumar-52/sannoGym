import { useNavigate } from "react-router-dom";

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 px-4">
      {/* Icon */}
      <div className="text-red-500 mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-24 w-24 animate-bounce"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v2m0 4h.01M12 2a10 10 0 1010 10A10 10 0 0012 2z"
          />
        </svg>
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 text-center">
        Unauthorized Access
      </h1>

      {/* Subtitle */}
      <p className="text-gray-300 text-center mb-8">
        You do not have permission to view this page.
      </p>

      {/* Button */}
      <button
        onClick={() => navigate("/")}
        className="px-6 py-3 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold 
                   transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-400"
      >
        Go to Login
      </button>
    </div>
  );
};

export default Unauthorized;
