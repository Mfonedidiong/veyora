
import React, { useEffect, useState } from 'react'

const categories = [
  'All Stories',
  'Nigeria',
  'Africa',
  'World',
  'Business',
  'Sports',
  'Entertainment',
  'Technology',
  'Politics',
  'Science',
  'Education',
  'Environment'
]

const categoryFilters = {
  Nigeria: (story) =>
    story.region?.toLowerCase() === 'nigeria' ||
    story.country?.toLowerCase() === 'nigeria',

  Africa: (story) =>
    story.category_slug === 'africa' ||
    story.region?.toLowerCase() === 'africa',

  World: (story) =>
    story.category_slug === 'world-news' ||
    story.region?.toLowerCase() === 'world' ||
    story.region?.toLowerCase() === 'international',

  Business: (story) =>
    story.category_slug === 'business-economy',

  Sports: (story) =>
    story.category_slug === 'sports',

  Entertainment: (story) =>
    story.category_slug === 'entertainment',

  Technology: (story) =>
    story.category_slug === 'technology',

  Politics: (story) =>
    story.category_slug === 'politics-governance',

  Science: (story) =>
    story.category_slug === 'science-health',

  Education: (story) =>
    story.category_slug === 'education',

  Environment: (story) =>
    story.category_slug === 'environment-climate'
}

const categoryLabels = {
  'Politics & Governance': 'Politics',
  'Business & Economy': 'Business',
  'World News': 'World',
  'Science & Health': 'Science',
  'Environment & Climate': 'Environment'
}

function formatStoryDate(date) {
  if (!date) return 'Latest Update'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Latest Update'
  }

  return parsedDate.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All Stories')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStory, setSelectedStory] = useState(null)

  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Retrieve published and verified stories from VEYORA's API
  useEffect(() => {
    const controller = new AbortController()

    async function fetchStories() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch('/api/articles?limit=50', {
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error('Unable to retrieve VEYORA stories.')
        }

        const data = await response.json()

        if (!data.success || !Array.isArray(data.articles)) {
          throw new Error('The news service returned an invalid response.')
        }

        const formattedStories = data.articles.map((article) => ({
          ...article,
          category:
            categoryLabels[article.category] || article.category,
          description: article.summary || '',
          content: article.body
            ? article.body.split(/\n{2,}/).map((paragraph) => paragraph.trim()).filter(Boolean)
            : [article.summary || 'More information will be available soon.'],
          time: formatStoryDate(
            article.first_published_at || article.last_updated_at
          )
        }))

        setStories(formattedStories)
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('VEYORA news error:', err)
          setError('We could not load the latest stories. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchStories()

    return () => controller.abort()
  }, [])

  const filteredStories = stories.filter((story) => {
    const matchesCategory =
      activeCategory === 'All Stories' ||
      categoryFilters[activeCategory]?.(story) === true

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

              {loading ? (

                <div className="no-stories">
                  <h3>Loading the latest stories...</h3>
                  <p>Connecting to the VEYORA news service.</p>
                </div>

              ) : error ? (

                <div className="no-stories">
                  <h3>Stories temporarily unavailable.</h3>
                  <p>{error}</p>

                  <button
                    className="read-more"
                    onClick={() => window.location.reload()}
                  >
                    Try again →
                  </button>
                </div>

              ) : filteredStories.length > 0 ? (

                filteredStories.map((story) => (

                  <article
                    className="story-card"
                    key={story.id}
                  >

                    <div className={`story-visual visual-${story.id}`}>

                      <span>
                        {String(story.id).padStart(2, '0')}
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
                      : stories.length === 0
                        ? 'Our newsroom is preparing its first stories.'
                        : `More ${activeCategory} coverage is coming.`}
                  </h3>

                  <p>
                    {searchQuery
                      ? 'Try another search or explore all available stories.'
                      : stories.length === 0
                        ? 'VEYORA publishes stories that meet its verification standards. Please check back as our coverage grows.'
                        : 'There are currently no published stories in this section. Check back as our coverage expands.'}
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
