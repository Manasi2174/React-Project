import React from 'react'

function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white py-6 mt-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        {/* Brand & Copyright */}
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <span className="font-bold text-lg tracking-wide">Employee System</span>
          <span className="ml-2 text-sm">&copy; {new Date().getFullYear()} All rights reserved.</span>
        </div>

        {/* Social Links */}
        <div className="flex space-x-6">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform" title="GitHub">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.02c-3.2.7-3.87-1.54-3.87-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.75-1.56-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98.01 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.09 0 4.43-2.7 5.41-5.27 5.7.42.36.8 1.09.8 2.2v3.26c0 .31.21.67.8.56A10.99 10.99 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z"/></svg>
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform" title="Twitter">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4.36a9.09 9.09 0 0 1-2.88 1.1A4.52 4.52 0 0 0 16.11 0c-2.5 0-4.52 2.02-4.52 4.52 0 .35.04.69.11 1.02A12.94 12.94 0 0 1 3.15 1.67a4.52 4.52 0 0 0-.61 2.28c0 1.57.8 2.96 2.02 3.77A4.48 4.48 0 0 1 2.8 7.1v.06c0 2.2 1.56 4.03 3.64 4.45-.38.1-.78.16-1.19.16-.29 0-.57-.03-.85-.08.57 1.78 2.22 3.08 4.18 3.12A9.05 9.05 0 0 1 2 19.54a12.8 12.8 0 0 0 6.94 2.03c8.33 0 12.89-6.9 12.89-12.89 0-.2 0-.39-.01-.58A9.22 9.22 0 0 0 23 3z"/></svg>
          </a>
          <a href="mailto:info@employeesystem.com" className="hover:scale-110 transition-transform" title="Email">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M21 4H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 2v.01L12 13 3 6.01V6h18zM3 20V8.99l9 7.99 9-7.99V20H3z"/></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer