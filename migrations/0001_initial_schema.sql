PRAGMA foreign_keys = ON;

-- =========================================
-- VEYORA: EDITORIAL CATEGORIES
-- =========================================

CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO categories (name, slug, description) VALUES
('Politics & Governance', 'politics-governance', 'Political developments, elections and governance.'),
('Business & Economy', 'business-economy', 'Markets, finance, trade and economic developments.'),
('Sports', 'sports', 'Local, African and international sports coverage.'),
('Entertainment', 'entertainment', 'Film, music, television, culture and entertainment.'),
('Technology', 'technology', 'Technology, innovation and digital developments.'),
('World News', 'world-news', 'Major international developments and global affairs.'),
('Africa', 'africa', 'News and developments from across Africa.'),
('Science & Health', 'science-health', 'Scientific discoveries, public health and medical developments.'),
('Education', 'education', 'Schools, universities, learning and education policy.'),
('Environment & Climate', 'environment-climate', 'Climate, conservation and environmental developments.');

-- =========================================
-- VEYORA: NEWS SOURCES
-- =========================================

CREATE TABLE IF NOT EXISTS sources (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    region TEXT NOT NULL,
    country TEXT,
    website_url TEXT,
    feed_url TEXT,
    credibility_status TEXT NOT NULL DEFAULT 'pending'
        CHECK (credibility_status IN ('pending', 'approved', 'rejected')),
    permission_status TEXT NOT NULL DEFAULT 'pending'
        CHECK (permission_status IN ('pending', 'approved', 'permission_required', 'restricted')),
    monitoring_status TEXT NOT NULL DEFAULT 'inactive'
        CHECK (monitoring_status IN ('active', 'inactive', 'paused')),
    last_checked_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- =========================================
-- VEYORA: NEWS ARTICLES
-- =========================================

CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    summary TEXT NOT NULL,
    body TEXT,
    region TEXT NOT NULL DEFAULT 'Nigeria',
    country TEXT,
    story_type TEXT NOT NULL DEFAULT 'standard'
        CHECK (story_type IN ('standard', 'breaking', 'developing')),
    status TEXT NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'under_review', 'verified', 'published', 'held', 'rejected', 'archived')),
    verification_status TEXT NOT NULL DEFAULT 'pending'
        CHECK (verification_status IN ('pending', 'verified', 'uncertain', 'failed')),
    image_url TEXT,
    first_published_at TEXT,
    last_updated_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- =========================================
-- VEYORA: ARTICLE SOURCE REFERENCES
-- =========================================

CREATE TABLE IF NOT EXISTS article_sources (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    article_id INTEGER NOT NULL,
    source_id INTEGER NOT NULL,
    source_url TEXT NOT NULL,
    source_headline TEXT,
    published_at TEXT,
    collected_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
    FOREIGN KEY (source_id) REFERENCES sources(id),
    UNIQUE (source_id, source_url)
);

-- =========================================
-- VEYORA: VERIFICATION RECORDS
-- =========================================

CREATE TABLE IF NOT EXISTS verification_checks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    article_id INTEGER NOT NULL,
    check_type TEXT NOT NULL,
    result TEXT NOT NULL
        CHECK (result IN ('pending', 'pass', 'fail', 'uncertain')),
    details TEXT,
    checked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE
);

-- =========================================
-- VEYORA: PUBLICATION HISTORY
-- =========================================

CREATE TABLE IF NOT EXISTS publication_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    article_id INTEGER NOT NULL,
    action TEXT NOT NULL
        CHECK (action IN ('published', 'updated', 'held', 'unpublished', 'rejected')),
    details TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE
);

-- =========================================
-- VEYORA: AUTOMATIC COLLECTION LOGS
-- =========================================

CREATE TABLE IF NOT EXISTS ingestion_runs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    started_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at TEXT,
    status TEXT NOT NULL DEFAULT 'running'
        CHECK (status IN ('running', 'completed', 'failed')),
    sources_checked INTEGER NOT NULL DEFAULT 0,
    stories_collected INTEGER NOT NULL DEFAULT 0,
    stories_published INTEGER NOT NULL DEFAULT 0,
    error_message TEXT
);

-- =========================================
-- PERFORMANCE INDEXES
-- =========================================

CREATE INDEX IF NOT EXISTS idx_articles_category
ON articles(category_id);

CREATE INDEX IF NOT EXISTS idx_articles_status
ON articles(status);

CREATE INDEX IF NOT EXISTS idx_articles_published
ON articles(first_published_at);

CREATE INDEX IF NOT EXISTS idx_articles_region
ON articles(region);

CREATE INDEX IF NOT EXISTS idx_article_sources_article
ON article_sources(article_id);

CREATE INDEX IF NOT EXISTS idx_verification_article
ON verification_checks(article_id);

CREATE INDEX IF NOT EXISTS idx_publication_article
ON publication_events(article_id);

CREATE INDEX IF NOT EXISTS idx_sources_monitoring
ON sources(monitoring_status, credibility_status, permission_status);
