import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Projects() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://api.github.com/users/amitabhsinghh/repos?sort=updated')
      .then(res => res.json())
      .then(data => {
        const originals = data.filter(repo => !repo.fork)
        setRepos(originals)
        setLoading(false)
      })
  }, [])

  return (
    <section id="projects" className="py-20 px-4 md:px-8 max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-10 text-center text-white tracking-tight">Projects</h2>
      {loading ? (
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FC3C44]"></div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {repos.map((repo, i) => (
            <motion.a
              key={i}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-neutral-900/80 border border-neutral-700 shadow-lg p-6 flex flex-col gap-2 transition-all duration-200 hover:shadow-[#FC3C44]/30 hover:border-[#FC3C44] focus:border-[#FC3C44] group"
              style={{ boxShadow: '0 4px 32px 0 rgba(236, 72, 153, 0.05)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <h3 className="text-xl font-semibold mb-1 text-white group-hover:text-[#FC3C44] group-focus:text-[#FC3C44] transition-colors duration-200">
                {repo.name}
              </h3>
              <p className="text-neutral-300 text-base min-h-[48px]">{repo.description || "No description"}</p>
            </motion.a>
          ))}
        </div>
      )}
    </section>
  )
}