const footerLinks = {
  Company: ['About us', 'Careers', 'Security', 'Status', 'Terms & privacy'],
  Download: ['iOS & Android', 'Mac & Windows', 'Web Clipper'],
  Resources: [
    'Blog',
    'Help center',
    'Guides',
    'Templates',
    'Affiliates',
    'Community',
    'Integrations',
  ],
  'Notion for': ['Enterprise', 'Small business', 'Personal', 'Remote work', 'Startups'],
}

export function Footer() {
  return (
    <footer className="bg-[#f6f5f4] border-t border-[#e8e8e4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Brand */}
          <div className="shrink-0">
            <div className="flex items-center gap-2 mb-4">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <rect width="24" height="24" rx="5" fill="#191918" />
                <text x="8" y="16" fontSize="10" fontWeight="700" fill="white" fontFamily="Inter">N</text>
              </svg>
              <span className="font-bold text-[#191918]">Notion</span>
            </div>
            <div className="flex items-center gap-3 mb-6">
              {['𝕏', 'in', 'yt', 'ig'].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="text-[#a39e98] hover:text-[#191918] transition-colors text-sm font-medium"
                >
                  {icon}
                </a>
              ))}
            </div>
            <select className="text-sm text-[#615d59] bg-transparent border border-[#e8e8e4] rounded-md px-3 py-1.5 cursor-pointer">
              <option>English</option>
              <option>Japanese</option>
              <option>Korean</option>
              <option>French</option>
              <option>German</option>
            </select>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 flex-1">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-xs font-semibold text-[#191918] uppercase tracking-wider mb-4">
                  {category}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-[#78736f] hover:text-[#191918] transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-[#e8e8e4] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#a39e98]">© 2025 Notion Labs, Inc.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-[#a39e98] hover:text-[#615d59] transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-[#a39e98] hover:text-[#615d59] transition-colors">Terms</a>
            <a href="#" className="text-xs text-[#a39e98] hover:text-[#615d59] transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
