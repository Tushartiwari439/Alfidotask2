import React from 'react'

const Footer = () => {
  return (
    // <footer className='w-full absolute left-0 right-0 bg-gray-900 text-white text-center p-4 font-sans z-20'>
    //     Footer
    // </footer>
    <footer className="w-full bg-gray-900 text-white font-sans z-20">
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        {/* School Info */}
        <div>
          <h2 className="text-lg font-semibold mb-2">📚 Smart Ed</h2>
          <p>Empowering schools with seamless management tools and intuitive design.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-2">🔗 Quick Links</h2>
          <ul className="space-y-1">
            <li><a href="/dashboard" className="hover:underline">Dashboard</a></li>
            <li><a href="/admissions" className="hover:underline">Admissions</a></li>
            <li><a href="/calendar" className="hover:underline">Academic Calendar</a></li>
            <li><a href="/contact" className="hover:underline">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg font-semibold mb-2">📞 Get in Touch</h2>
          <p>Email: support@smarted.io</p>
          <p>Phone: +91 01234 56789</p>
          <p>Location: Lucknow, India</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-6 p-4 text-center text-xs text-gray-400 ">
        &copy; {new Date().getFullYear()} Smart Ed. All rights reserved.
      </div>
    </footer>

  )
}

export default Footer
