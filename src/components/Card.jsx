import React from "react";

const Card = ({ name, role, company, skills, bio, salary, pic }) => {
  return (
    <div className="card w-[350px] h-135 bg-zinc-50 p-3 rounded-lg shadow-2xl">
      <div className="w-full   flex justify-between p-4">
        <button className="bg-green-500 p-1 px-3 rounded-full text-white">
          available
        </button>
        <h4 className="font-semibold">{salary}</h4>
      </div>
      <div className="flex justify-center">
        <img className="h-30 w-30 rounded-full object-cover" src={pic} alt="" />
      </div>
      <h1 className="text-center mt-2 text-2xl font-semibold text-gray-800">
        {name}
      </h1>
      <p className="text-center mt-1 text-gray-400 ">{role}</p>
      <p
        className={`text-center mt-2 ${
          company === "Freelancer"
            ? "text-green-400"
            : company === "Epic Coders" || company === "NextVision"
            ? "text-sky-400"
            : company === "Creative Cloudworks"
            ? "text-red-400"  : company === "Apple Inc."
            ? "text-cyan-500"
            : "text-gray-600"
        }`}
      >
        {company}
      </p>
      <div className="flex justify-between gap-2 mt-2">
        {skills.map((skill, index) => (
          <>
            <button
              key={index}
              className="border border-gray-200 text-zinc-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-sky-500 hover:text-white transition"
            >
              {skill}
            </button>
          </>
        ))}
      </div>
      <p className="text-gray-500 mt-2  h-30 p-3 text-sm">{bio}</p>
      <hr className="w-1/2 mx-auto border-t border-gray-300" />
      <div
        className="mt-3 p-4 text-center bg-sky-500 font-semibold text-white 
  hover:bg-sky-600 hover:text-white transition-colors duration-300 cursor-pointer rounded-lg"
      >
        VIEW PROFILE
      </div>
    </div>
  );
};

export default Card;
