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

    const query = searchQuery.toLowerCase().trim()

    const matchesSearch =
      story.title.toLowerCase().includes(query) ||
      story.description.toLowerCase().includes(query) ||
      story.category.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })

  const goToCategory = (category) => {
    setSelectedStory(null)
    setActiveCategory(category)
    setSearchOpen(false)
    setSearchQuery('')

    setTimeout(() => {
      document.getElementById('latest')?.scrollIntoView({
        behavior: 'smooth'
      })
    }, 50)
  }

  const goHome = () => {
    setSelectedStory(null)
    setActiveCategory('All Stories')
    setSearchQuery('')
    setSearchOpen(false)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const openStory = (story) => {
    setSelectedStory(story)
    setSearchOpen(false)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const closeStory = () => {
    setSelectedStory(null)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const toggleSearch = () => {
    setSelectedStory(null)
    setSearchOpen((previous) => !previous)
  }

  return (
    <div className="app">

      <header className="header">

        <a
          href="#home"
          className="logo"
          onClick={goHome}
        >
          VEYORA<span>.</span>
        </a>

        <nav>
          <a href="#home" onClick={goHome}>
            Home
          </a>

          <a
            href="#latest"
            onClick={() => goToCategory('All Stories')}
          >
            Latest
          </a>

          <a
            href="#latest"
            onClick={() => goToCategory('Africa')}
          >
            Africa
          </a>

          <a
            href="#latest"
            onClick={() => goToCategory('World')}
          >
            World
          </a>
        </nav>

        <button
          className="search"
          onClick={toggleSearch}
          aria-label="Toggle search"
          aria-expanded={searchOpen}
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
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

          <button
            onClick={() => {
              setSearchQuery('')
              setSearchOpen(false)
            }}
          >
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
                className={
                  activeCategory === category
                    ? 'category-active'
                    : ''
                }
                onClick={() => goToCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>

            ))}

          </section>

          <section className="latest" id="latest">

            <div className="section-heading">

              <div>

                <span className="eyebrow">
                  STAY INFORMED
                </span>

                <h2>
                  {activeCategory === 'All Stories'
                    ? 'Stories that matter.'
                    : `${activeCategory} Stories.`}
                </h2>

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

                <div className="no-stories">

                  <h3>
                    {searchQuery
                      ? 'No matching stories found.'
                      : `More ${activeCategory} coverage is coming.`}
                  </h3>

                  <p>
                    {searchQuery
                      ? 'Try another search or explore all available stories.'
                      : 'VEYORA is preparing more stories for this section. Check back as our coverage expands.'}
                  </p>

                  <button
                    className="read-more"
                    onClick={() => goToCategory('All Stories')}
                  >
                    Explore all stories →
                  </button>

                </div>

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
          onClick={goHome}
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