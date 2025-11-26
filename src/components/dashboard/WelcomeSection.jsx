import React from "react";

export const WelcomeSection = ({ userName = "Friend" }) => {
  return (
    <section className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-xl p-6 shadow">
      <div className="flex items-center gap-4">
        <img src="/mnt/data/a09c2aa0-1853-4f5d-a3f5-0db8147a6a6c.png" alt="logo" className="h-16 w-16 rounded" />
        <div>
          <div className="text-sm uppercase opacity-80">Welcome back</div>
          <div className="text-2xl font-bold">Hi, {userName} 👋</div>
        </div>
      </div>
    </section>
  );
};