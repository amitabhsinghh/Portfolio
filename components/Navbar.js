import { useState, useEffect } from 'react'

export default function Navbar() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero','about','experience','projects','education','footer']
      let current = 'hero'
      for (let id of sections) {
        const section = document.getElementById(id)
        if (section && window.scrollY >= section.offsetTop - 100) {
          current = id
        }
      }
      setActive(current)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/40 dark:bg-black/40 backdrop-blur-lg z-50 px-6 py-4 flex justify-between items-center">
      <div className="space-x-6">
        {['experience','projects','education'].map(id => (
          <a key={id} href={`#${id}`} className={active===id? 'text-appleRed font-semibold':'hover:opacity-70'}>
            {id.charAt(0).toUpperCase()+id.slice(1)}
          </a>
        ))}
      </div>
    </nav>
  )
}