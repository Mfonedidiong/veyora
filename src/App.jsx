
import React from 'react'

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
    category: 'NIGERIA',
    title: 'Understanding the developments shaping Nigeria today',
    description: 'Essential context behind the issues affecting the country.',
    time: 'Top Story'
  },
  {
    category: 'AFRICA',
    title: 'The ideas and opportunities transforming Africa',
    description: 'A closer look at the people, policies and possibilities shaping the continent.',
    time: 'Africa Briefing'
  },
  {
    category: 'WORLD',
    title: 'The global developments worth understanding',
    description: 'Making sense of important international events and their wider implications.',
    time: 'World Briefing'
  }
]

function App() {
  return (
    <div className="app">
      <header className="header">
        <a href="/" className="logo">
          VEYORA<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#latest">Latest</a>
          <a href="#africa">Africa</a>
          <a href="#world">World</a>
        </nav>

        <button className="search">⌕</button>
      </header>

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
            <a href="#latest" key={category}>
              {category}
            </a>
          ))}
        </section>

        <section className="latest" id="latest">
          <div className="section-heading">
            <div>
              <span className="eyebrow">STAY INFORMED</span>
              <h2>Stories that matter.</h2>
            </div>
            <span className="section-note">THE VEYORA EDITION</span>
          </div>

          <div className="story-grid">
            {stories.map((story, index) => (
              <article className="story-card" key={story.category}>
                <div className={`story-visual visual-${index + 1}`}>
                  <span>0{index + 1}</span>
                </div>

                <div className="story-info">
                  <span className="story-category">
                    {story.category}
                  </span>

                  <h3>{story.title}</h3>

                  <p>{story.description}</p>

                  <span className="story-time">{story.time}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="newsletter">
          <span className="eyebrow">THE WORLD, IN PERSPECTIVE</span>
          <h2>Knowledge changes everything.</h2>
          <p>
            Discover the stories behind the headlines.
            Welcome to a more informed world.
          </p>
        </section>
      </main>

      <footer>
        <a href="/" className="logo">
          VEYORA<span>.</span>
        </a>
        <p>The world. Explained. Every day.</p>
        <span>© 2026 VEYORA</span>
      </footer>
    </div>
  )
}

export default App

import React from 'react'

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
    category: 'NIGERIA',
    title: 'Understanding the developments shaping Nigeria today',
    description: 'Essential context behind the issues affecting the country.',
    time: 'Top Story'
  },
  {
    category: 'AFRICA',
    title: 'The ideas and opportunities transforming Africa',
    description: 'A closer look at the people, policies and possibilities shaping the continent.',
    time: 'Africa Briefing'
  },
  {
    category: 'WORLD',
    title: 'The global developments worth understanding',
    description: 'Making sense of important international events and their wider implications.',
    time: 'World Briefing'
  }
]

function App() {
  return (
    <div className="app">
      <header className="header">
        <a href="/" className="logo">
          VEYORA<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#latest">Latest</a>
          <a href="#africa">Africa</a>
          <a href="#world">World</a>
        </nav>

        <button className="search">⌕</button>
      </header>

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
            <a href="#latest" key={category}>
              {category}
            </a>
          ))}
        </section>

        <section className="latest" id="latest">
          <div className="section-heading">
            <div>
              <span className="eyebrow">STAY INFORMED</span>
              <h2>Stories that matter.</h2>
            </div>
            <span className="section-note">THE VEYORA EDITION</span>
          </div>

          <div className="story-grid">
            {stories.map((story, index) => (
              <article className="story-card" key={story.category}>
                <div className={`story-visual visual-${index + 1}`}>
                  <span>0{index + 1}</span>
                </div>

                <div className="story-info">
                  <span className="story-category">
                    {story.category}
                  </span>

                  <h3>{story.title}</h3>

                  <p>{story.description}</p>

                  <span className="story-time">{story.time}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="newsletter">
          <span className="eyebrow">THE WORLD, IN PERSPECTIVE</span>
          <h2>Knowledge changes everything.</h2>
          <p>
            Discover the stories behind the headlines.
            Welcome to a more informed world.
          </p>
        </section>
      </main>

      <footer>
        <a href="/" className="logo">
          VEYORA<span>.</span>
        </a>
        <p>The world. Explained. Every day.</p>
        <span>© 2026 VEYORA</span>
      </footer>
    </div>
  )
}

export default App

import React from 'react'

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
    category: 'NIGERIA',
    title: 'Understanding the developments shaping Nigeria today',
    description: 'Essential context behind the issues affecting the country.',
    time: 'Top Story'
  },
  {
    category: 'AFRICA',
    title: 'The ideas and opportunities transforming Africa',
    description: 'A closer look at the people, policies and possibilities shaping the continent.',
    time: 'Africa Briefing'
  },
  {
    category: 'WORLD',
    title: 'The global developments worth understanding',
    description: 'Making sense of important international events and their wider implications.',
    time: 'World Briefing'
  }
]

function App() {
  return (
    <div className="app">
      <header className="header">
        <a href="/" className="logo">
          VEYORA<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#latest">Latest</a>
          <a href="#africa">Africa</a>
          <a href="#world">World</a>
        </nav>

        <button className="search">⌕</button>
      </header>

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
            <a href="#latest" key={category}>
              {category}
            </a>
          ))}
        </section>

        <section className="latest" id="latest">
          <div className="section-heading">
            <div>
              <span className="eyebrow">STAY INFORMED</span>
              <h2>Stories that matter.</h2>
            </div>
            <span className="section-note">THE VEYORA EDITION</span>
          </div>

          <div className="story-grid">
            {stories.map((story, index) => (
              <article className="story-card" key={story.category}>
                <div className={`story-visual visual-${index + 1}`}>
                  <span>0{index + 1}</span>
                </div>

                <div className="story-info">
                  <span className="story-category">
                    {story.category}
                  </span>

                  <h3>{story.title}</h3>

                  <p>{story.description}</p>

                  <span className="story-time">{story.time}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="newsletter">
          <span className="eyebrow">THE WORLD, IN PERSPECTIVE</span>
          <h2>Knowledge changes everything.</h2>
          <p>
            Discover the stories behind the headlines.
            Welcome to a more informed world.
          </p>
        </section>
      </main>

      <footer>
        <a href="/" className="logo">
          VEYORA<span>.</span>
        </a>
        <p>The world. Explained. Every day.</p>
        <span>© 2026 VEYORA</span>
      </footer>
    </div>
  )
}

export default App

import React from 'react'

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
    category: 'NIGERIA',
    title: 'Understanding the developments shaping Nigeria today',
    description: 'Essential context behind the issues affecting the country.',
    time: 'Top Story'
  },
  {
    category: 'AFRICA',
    title: 'The ideas and opportunities transforming Africa',
    description: 'A closer look at the people, policies and possibilities shaping the continent.',
    time: 'Africa Briefing'
  },
  {
    category: 'WORLD',
    title: 'The global developments worth understanding',
    description: 'Making sense of important international events and their wider implications.',
    time: 'World Briefing'
  }
]

function App() {
  return (
    <div className="app">
      <header className="header">
        <a href="/" className="logo">
          VEYORA<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#latest">Latest</a>
          <a href="#africa">Africa</a>
          <a href="#world">World</a>
        </nav>

        <button className="search">⌕</button>
      </header>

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
            <a href="#latest" key={category}>
              {category}
            </a>
          ))}
        </section>

        <section className="latest" id="latest">
          <div className="section-heading">
            <div>
              <span className="eyebrow">STAY INFORMED</span>
              <h2>Stories that matter.</h2>
            </div>
            <span className="section-note">THE VEYORA EDITION</span>
          </div>

          <div className="story-grid">
            {stories.map((story, index) => (
              <article className="story-card" key={story.category}>
                <div className={`story-visual visual-${index + 1}`}>
                  <span>0{index + 1}</span>
                </div>

                <div className="story-info">
                  <span className="story-category">
                    {story.category}
                  </span>

                  <h3>{story.title}</h3>

                  <p>{story.description}</p>

                  <span className="story-time">{story.time}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="newsletter">
          <span className="eyebrow">THE WORLD, IN PERSPECTIVE</span>
          <h2>Knowledge changes everything.</h2>
          <p>
            Discover the stories behind the headlines.
            Welcome to a more informed world.
          </p>
        </section>
      </main>

      <footer>
        <a href="/" className="logo">
          VEYORA<span>.</span>
        </a>
        <p>The world. Explained. Every day.</p>
        <span>© 2026 VEYORA</span>
      </footer>
    </div>
  )
}

export default App
