
import React, { useState } from 'react'

const categories = [
  'All Stories',
  'Nigeria',
  'Africa',
  'World',
  'Business',
  'Technology',
  'Politics',
  'Science'
]

const stories = [
  {
    category: 'Nigeria',
    title: 'Understanding the developments shaping Nigeria today',
    description: 'Essential context behind the issues affecting the country.',
    time: 'Top Story'
  },
  {
    category: 'Africa',
    title: 'The ideas and opportunities transforming Africa',
    description: 'A closer look at the people, policies and possibilities shaping the continent.',
    time: 'Africa Briefing'
  },
  {
    category: 'World',
    title: 'The global developments worth understanding',
    description: 'Making sense of important international events and their wider implications.',
    time: 'World Briefing'
  }
]

function App() {
  const [activeCategory, setActiveCategory] = useState('All Stories')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredStories = stories.filter((story) => {
    const matchesCategory =
      activeCategory === 'All Stories' ||
      story.category === activeCategory

    const matchesSearch =
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.category.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="app">

      <header className="header">
        <a href="#home" className="logo">
          VEYORA<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#latest">Latest</a>
          <a href="#africa">Africa</a>
          <a href="#world">World</a>
        </nav>

        <button
          className="search"
          onClick={() => setSearchOpen(!searchOpen)}
          aria-label="Toggle search"
        >
          ⌕
        </button>
      </header>

      {searchOpen && (
        <div className="search-panel">
          <input
            type="search"
            placeholder="Search stories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search stories"
          />

          <button onClick={() => {
            setSearchQuery('')
            setSearchOpen(false)
          }}>
            Close
          </button>
        </div>
      )}

      <main id="home">

        <section className="hero">
          <div className="hero-content">

            <span className="eyebrow">
              THE WORLD. EXPLAINED. EVERY DAY.
            </span>

            <h1>
              Understand<br />
              what matters<span>.</span>
            </h1>

            <p>
              Important stories. Clear explanations.
              A better understanding of the world around you.
            </p>

            <a href="#latest" className="hero-button">
              Explore the stories →
            </a>

          </div>

          <div className="hero-side">
            <div className="hero-mark">V</div>
            <p>INFORMATION WITH PURPOSE.</p>
          </div>
        </section>

        <section className="categories">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                background: activeCategory === category
                  ? '#d9b779'
                  : 'transparent',
                color: activeCategory === category
                  ? '#101827'
                  : '#aeb8c8',
                border: 'none',
                padding: '8px 12px',
                borderRadius: '3px',
                cursor: 'pointer',
                font: 'inherit',
                whiteSpace: 'nowrap'
              }}
            >
              {category}
            </button>
          ))}

        </section>

        <section className="latest" id="latest">

          <div className="section-heading">
            <div>
              <span className="eyebrow">STAY INFORMED</span>
              <h2>Stories that matter.</h2>
            </div>

            <span className="section-note">
              THE VEYORA EDITION
            </span>
          </div>

          <div className="story-grid">

            {filteredStories.length > 0 ? (

              filteredStories.map((story, index) => (
                <article
                  className="story-card"
                  key={story.category}
                  id={story.category.toLowerCase()}
                >

                  <div className={`story-visual visual-${stories.indexOf(story) + 1}`}>
                    <span>
                      0{stories.indexOf(story) + 1}
                    </span>
                  </div>

                  <div className="story-info">

                    <span className="story-category">
                      {story.category.toUpperCase()}
                    </span>

                    <h3>{story.title}</h3>

                    <p>{story.description}</p>

                    <span className="story-time">
                      {story.time}
                    </span>

                  </div>

                </article>
              ))

            ) : (

              <p style={{
                color: '#98a5b7',
                padding: '25px 0',
                gridColumn: '1 / -1'
              }}>
                No stories found. Try another category or search.
              </p>

            )}

          </div>

        </section>

        <section className="newsletter">

          <span className="eyebrow">
            THE WORLD, IN PERSPECTIVE
          </span>

          <h2>Knowledge changes everything.</h2>

          <p>
            Discover the stories behind the headlines.
            Welcome to a more informed world.
          </p>

        </section>

      </main>

      <footer>

        <a href="#home" className="logo">
          VEYORA<span>.</span>
        </a>

        <p>The world. Explained. Every day.</p>

        <span>© 2026 VEYORA</span>

      </footer>

    </div>
  )
}

export default App
