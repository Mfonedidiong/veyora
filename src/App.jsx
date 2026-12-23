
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
    id: 1,
    category: 'Nigeria',
    title: 'Understanding the developments shaping Nigeria today',
    description: 'Essential context behind the issues affecting the country.',
    time: 'Top Story',
    content: [
      'Nigeria is a country shaped by changing economic conditions, public decisions, innovation and the everyday experiences of its people.',
      'Understanding these developments requires looking beyond headlines. Economic policies, education, infrastructure, security and technology all influence how communities and businesses experience change.',
      'For citizens, the important question is not only what has happened, but why it matters and what could happen next.',
      'At VEYORA, our goal is to explain important developments clearly, provide useful context and help readers understand the issues shaping the country.'
    ]
  },
  {
    id: 2,
    category: 'Africa',
    title: 'The ideas and opportunities transforming Africa',
    description: 'A closer look at the people, policies and possibilities shaping the continent.',
    time: 'Africa Briefing',
    content: [
      'Across Africa, new ideas, businesses and technologies are creating opportunities and changing how communities approach development.',
      'From digital innovation to agriculture, education and infrastructure, the continent has a wide range of emerging possibilities.',
      'However, progress also depends on addressing challenges such as access to finance, reliable infrastructure and quality education.',
      'Understanding Africa means recognising both its opportunities and the issues that will influence its future.'
    ]
  },
  {
    id: 3,
    category: 'World',
    title: 'The global developments worth understanding',
    description: 'Making sense of important international events and their wider implications.',
    time: 'World Briefing',
    content: [
      'Events in one part of the world can have consequences far beyond national borders.',
      'International trade, diplomacy, technology, climate and economic decisions influence countries and communities in different ways.',
      'Understanding global developments requires examining their background, the people involved and the possible consequences.',
      'VEYORA aims to make these complex subjects easier to understand through clear explanations and meaningful context.'
    ]
  }
]

function App() {
  const [activeCategory, setActiveCategory] = useState('All Stories')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStory, setSelectedStory] = useState(null)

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

  const openStory = (story) => {
    setSelectedStory(story)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeStory = () => {
    setSelectedStory(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">

      <header className="header">
        <a
          href="#home"
          className="logo"
          onClick={closeStory}
        >
          VEYORA<span>.</span>
        </a>

        <nav>
          <a href="#home" onClick={closeStory}>Home</a>
          <a href="#latest" onClick={closeStory}>Latest</a>
          <a href="#africa" onClick={closeStory}>Africa</a>
          <a href="#world" onClick={closeStory}>World</a>
        </nav>

        <button
          className="search"
          onClick={() => {
            setSelectedStory(null)
            setSearchOpen(!searchOpen)
          }}
          aria-label="Toggle search"
        >
          ⌕
        </button>
      </header>

      {!selectedStory && searchOpen && (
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

      {selectedStory ? (

        <main className="article-page">

          <section className="article-header">

            <button
              className="hero-button"
              onClick={closeStory}
            >
              ← Back to stories
            </button>

            <span className="eyebrow">
              {selectedStory.category.toUpperCase()} / VEYORA EXPLAINS
            </span>

            <h1>{selectedStory.title}</h1>

            <p>{selectedStory.description}</p>

            <span className="story-time">
              {selectedStory.time}
            </span>

          </section>

          <article className="article-content">

            <div className="article-visual">
              <span>VEYORA.</span>
            </div>

            {selectedStory.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="article-end">
              <span>END OF ARTICLE</span>
              <button
                className="hero-button"
                onClick={closeStory}
              >
                ← Back to all stories
              </button>
            </div>

          </article>

        </main>

      ) : (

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

                filteredStories.map((story) => (
                  <article
                    className="story-card"
                    key={story.id}
                    id={story.category.toLowerCase()}
                  >

                    <div className={`story-visual visual-${story.id}`}>
                      <span>
                        0{story.id}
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

                      <button
                        className="read-more"
                        onClick={() => openStory(story)}
                      >
                        Read Full Story →
                      </button>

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

      )}

      <footer>

        <a
          href="#home"
          className="logo"
          onClick={closeStory}
        >
          VEYORA<span>.</span>
        </a>

        <p>The world. Explained. Every day.</p>

        <span>© 2026 VEYORA</span>

      </footer>

    </div>
  )
}

export default App
