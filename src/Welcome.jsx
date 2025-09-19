import React from 'react'

function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 flex flex-col">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white/20 backdrop-blur-md shadow-md">
        <div className="text-2xl font-bold text-white drop-shadow-lg tracking-wide">
          Employee System
        </div>
        <div className="space-x-6">
          <a href="/login" className="text-white font-medium hover:text-yellow-200 transition">Login</a>
          <a href="/register" className="text-white font-medium hover:text-yellow-200 transition">Register</a>
        </div>
      </nav>

      {/* Body Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 drop-shadow-lg">Welcome to Employee System</h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-8">
          The Employee System is a modern platform designed to streamline employee management for organizations. Easily register, login, and manage employee profiles, track performance, and access dashboards for insightful analytics. Built with a focus on simplicity, security, and efficiency, our system empowers HR teams and employees alike to collaborate and grow together.
        </p>
        <div className="bg-white/30 rounded-xl p-6 shadow-lg max-w-xl mx-auto">
          <ul className="text-left text-white/95 space-y-2">
            <li><span className="font-semibold">✔</span> Secure employee registration and login</li>
            <li><span className="font-semibold">✔</span> Profile management and updates</li>
            <li><span className="font-semibold">✔</span> Dashboard for analytics and insights</li>
            <li><span className="font-semibold">✔</span> User-friendly interface with responsive design</li>
          </ul>
        </div>
      </main>

    </div>
  )
}

export default Welcome