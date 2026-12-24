import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, Plane, Eye, EyeOff } from "lucide-react";

const Login = ({ setIsAuthOpen, setIsSignUp, isSignUp }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [ formInput, setFormInput] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })
  const navigate = useNavigate();

  const handleClose = () => {
    setIsAuthOpen(false);
  };

  const handleToggle = () => {
    setIsSignUp(!isSignUp);
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    <motion.main
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      onClick={handleClose}
    >
      <motion.div
        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-7 shadow-2xl sm:p-9"
        initial={{ opacity: 0, scale: 0.92, y: 25 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 25 }}
        transition={{
          duration: 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <motion.button
          type="button"
          onClick={handleClose}
          whileHover={{ rotate: 90, scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#EDF2F5] text-[#263D4E] transition-colors hover:bg-[#dce5eb]"
          aria-label="Close authentication form"
        >
          <X size={19} />
        </motion.button>

        {/* Logo */}
        <div className="mb-7 flex items-center gap-2">
          <a href="#" className="flex shrink-0 items-center">
            <img
              src="logo.png"
              alt="TripWise"
              className="h-12 w-auto max-w-[110px] object-contain  sm:h-14"
            />
          </a>
        </div>

        {/* Heading */}
        <div className="mb-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={isSignUp ? "signup-heading" : "login-heading"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-[#172936]">
                {isSignUp ? "Create an account" : "Welcome back"}
              </h2>

              <p className="mt-2 text-sm text-[#718B9B]">
                {isSignUp
                  ? "Start planning your next adventure with TripWise."
                  : "Sign in to continue your travel journey."}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Form */}
        <AnimatePresence mode="wait">
          <motion.form
            key={isSignUp ? "signup-form" : "login-form"}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.2 }}
            onSubmit={(e) => e.preventDefault()}
            className="space-y-5"
          >
            {/* Full Name - Signup only */}
            {isSignUp && (
              <div>
                <label className="mb-2 block text-sm font-medium text-[#263D4E]">
                  Full Name
                </label>

                <input
                  type="text"
                  value={formInput.name}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#dce5eb] bg-[#F5F7F8] px-4 py-3 text-sm text-[#172936] outline-none transition focus:border-[#718B9B] focus:ring-2 focus:ring-[#718B9B]/20"
                onChange={(e)=>{
                  setFormInput({
                    ...formInput, 
                    name: e.target.value
                  })
                  
                }}
                />

              </div>
            )}

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#263D4E]">
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#dce5eb] bg-[#F5F7F8] px-4 py-3 text-sm text-[#172936] outline-none transition focus:border-[#718B9B] focus:ring-2 focus:ring-[#718B9B]/20"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#263D4E]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[#dce5eb] bg-[#F5F7F8] px-4 py-3 pr-12 text-sm text-[#172936] outline-none transition focus:border-[#718B9B] focus:ring-2 focus:ring-[#718B9B]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#718B9B] hover:text-[#263D4E]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password - Signup only */}
            {isSignUp && (
              <div>
                <label className="mb-2 block text-sm font-medium text-[#263D4E]">
                  Confirm Password
                </label>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    className="w-full rounded-xl border border-[#dce5eb] bg-[#F5F7F8] px-4 py-3 pr-12 text-sm text-[#172936] outline-none transition focus:border-[#718B9B] focus:ring-2 focus:ring-[#718B9B]/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#718B9B] hover:text-[#263D4E]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Forgot Password */}
            {!isSignUp && (
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-sm font-medium text-[#718B9B] transition hover:text-[#263D4E]"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-xl bg-[#263D4E] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#263D4E]/15 transition hover:bg-[#172936]"
              onClick={() => {
                navigate("/dashboard");
              }}
            >
              {isSignUp ? "Create Account" : "Sign In"}
            </motion.button>
          </motion.form>
        </AnimatePresence>

        {/* Login / Signup Toggle */}
        <div className="mt-7 text-center text-sm text-[#718B9B]">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}

          <button
            type="button"
            onClick={handleToggle}
            className="ml-1 font-semibold text-[#263D4E] transition hover:text-[#718B9B]"
          >
            {isSignUp ? "Sign In" : "Sign Up"}
          </button>
        </div>
      </motion.div>
    </motion.main>
  );
};

export default Login;
