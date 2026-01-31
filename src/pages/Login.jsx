import React, { useState } from 'react'

const Login = () => {
  const [curentState, setSurentState] = useState("Sign Up");
  const onSubmitHandeller = async (e) => {
    e.preventDefault();
  }
  return (
    <form onSubmit={onSubmitHandeller} className="flex flex-col items-center w-[90%] sm:max-w-96  m-auto mt-14 gap-4 text-gray-800">
      <div className="inline-flex items-center gap-2 mb-2 mt-10 ">
        <p className="prata text-3xl">{curentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>
      {curentState === "Sign Up" ? (
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-800 rounded-2xl"
          placeholder="Name"
          required
        />
      ) : null}
      <input
        type="email"
        className="w-full px-3 py-2 border border-gray-800 rounded-2xl"
        placeholder="Email"
        required
      />{" "}
      <input
        type="password"
        className="w-full px-3 py-2 border border-gray-800 rounded-2xl"
        placeholder="Password"
        required
      />
      {curentState === "Login" ? (
        <div className="w-full flex justify-between text-sm mt-[-8px]">
          <p className="cursor-pointer hover:underline">Forgot your password</p>
          <p
            className="cursor-pointer text-blue-700 hover:underline"
            onClick={() => setSurentState("Sign Up")}
          >
            {" "}
            Creat account
          </p>
        </div>
      ) : (
        <div className="w-full flex justify-center  text-sm mt-[-8px]">
          <p
            className="cursor-pointer  text-blue-700 hover:underline"
            onClick={() => setSurentState("Login")}
          >
            Already have an account
          </p>
        </div>
      )}
      <button className="cursor-pointer bg-gray-800 text-white px-6 py-2 border border-gray-800 font-light rounded-2xl hover:bg-gray-50 hover:text-gray-800 transition-all duration-300 ease-in-out">
        {curentState === "Sign Up" ? "Create Account" : "Login"}
      </button>
    </form>
  );
}

export default Login
