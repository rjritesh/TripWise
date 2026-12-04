
import React from "react";

const Login = ({ setIsAuthOpen, setIsSignUp, isSignUp }) => {
  return (
    <main className="fixed inset-0 z-50 flex items-center justify-center bg-[#172936]/60 backdrop-blur-sm p-5">

      <div className="relative w-full max-w-md rounded-3xl border border-[#E8EEF1] bg-white p-7 shadow-2xl sm:p-9">

        {/* Close Button */}
        <button
          type="button"
          onClick={() => setIsAuthOpen(false)}
          className="absolute right-5 top-5 text-3xl text-[#718B9B] transition hover:text-[#172936] cursor-pointer"
        >
          &times;
        </button>

        {/* Logo */}
        <a href="/" className="text-xl font-extrabold italic text-[#172936]">
          TripWise
        </a>

        {/* Heading */}
        <div className="mt-8">
          <h2 className="text-3xl font-bold text-[#172936]">
            {!isSignUp ? "Welcome back!" : "Create an account"}
          </h2>

          <p className="mt-0 text-sm text-[#718B9B]">
            {isSignUp
              ? "Create your account and start exploring."
              : "Sign in to continue planning your next adventure."}
          </p>


          {/* Form */}
          <form
            className="mt-8 space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >

            {isSignUp && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#172936]">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#DCE5EA] px-4 py-3.5 text-sm text-[#172936] outline-none transition placeholder:text-[#A0ADB5] focus:border-[#263D4E] focus:ring-2 focus:ring-[#263D4E]/10"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#172936]">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#DCE5EA] px-4 py-3.5 text-sm text-[#172936] outline-none transition placeholder:text-[#A0ADB5] focus:border-[#263D4E] focus:ring-2 focus:ring-[#263D4E]/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#172936]">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#DCE5EA] px-4 py-3.5 text-sm text-[#172936] outline-none transition placeholder:text-[#A0ADB5] focus:border-[#263D4E] focus:ring-2 focus:ring-[#263D4E]/10"
              />
            </div>

            {isSignUp && (
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#172936]">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm your password"
                  className="w-full rounded-xl border border-[#DCE5EA] px-4 py-3.5 text-sm text-[#172936] outline-none transition placeholder:text-[#A0ADB5] focus:border-[#263D4E] focus:ring-2 focus:ring-[#263D4E]/10"
                />
              </div>
            )}

            {!isSignUp && (
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-sm font-semibold text-[#263D4E] hover:text-[#718B9B] cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#263D4E] py-4 text-sm font-bold text-white shadow-lg shadow-[#263D4E]/20 transition hover:-translate-y-0.5 hover:bg-[#172936] cursor-pointer"
            >
              {isSignUp ? "Create Account →" : "Login to Account →"}
            </button>

          </form>

          {/* Footer */}
          <p className="mt-7 text-center text-sm text-[#718B9B]">
            {isSignUp
              ? "Already have an account? "
              : "Don't have an account? "}

            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="font-bold text-[#263D4E] hover:text-[#718B9B] hover:underline cursor-pointer"
            >
              {isSignUp ? "Login" : "Sign Up"}
            </button>
          </p>

        </div>
      </div>
    </main>
  );
};

export default Login;
