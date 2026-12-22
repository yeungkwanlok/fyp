import { useEffect, useState } from 'react'
import './App.css'
import { posts, type Post } from './posts'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00+08:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

const readingMinutes = (post: Post) => {
  const words = [post.summary, ...post.body].join(' ').trim().split(/\s+/).length
  return Math.max(1, Math.round(words / 190))
}

function PostCard({ post }: { post: Post }) {
  const imageCount = post.images?.length ?? 0
  return (
    <article className="post" id={post.id}>
      <header className="post__head">
        <div className="post__week" aria-hidden="true">
          {post.weekLabel.replace('Week ', '').replace('Pre-season', '00')}
        </div>
        <div className="post__heading">
          <div className="post__meta">
            <span className="post__label">{post.weekLabel}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{readingMinutes(post)} min read</span>
          </div>
          <h3>{post.title}</h3>
        </div>
      </header>

      <p className="post__summary">{post.summary}</p>

      <div className="post__body">
        {post.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {post.images && (
        <div
          className={
            imageCount === 1
              ? 'post__images post__images--single'
              : imageCount === 2
                ? 'post__images post__images--two'
                : 'post__images post__images--grid'
          }
        >
          {post.images.map((image) => (
            <figure key={image.src}>
              <a href={asset(image.src)} target="_blank" rel="noreferrer" title="Open full image">
                <img src={asset(image.src)} alt={image.alt} loading="lazy" />
              </a>
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      <ul className="post__tags" aria-label="Tags">
        {post.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </article>
  )
}

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="site">
      <nav className={scrolled ? 'nav nav--scrolled' : 'nav'} aria-label="Main">
        <a className="nav__mark" href="#top">
          <span>DEXTER</span>
          <span className="nav__mark-slash">/</span>
          <span>FYP LOG</span>
        </a>
        <div className="nav__links">
          <a href="#about">About</a>
          <a href="#roles">Role split</a>
          <a href="#log">Weekly log</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div
          className="hero__image"
          aria-hidden="true"
          style={{ backgroundImage: `url(${asset('/blog/hero.webp')})` }}
        />
        <div className="hero__shade" aria-hidden="true" />
        <div className="hero__inner">
          <p className="eyebrow">SM4712B Firmament | CityU School of Creative Media</p>
          <h1>
            Dexter&apos;s
            <br />
            <span>production log.</span>
          </h1>
          <p className="hero__lede">
            A weekly record of character design, storyboards, animation and colour on a
            four-minute hand-drawn sci-fi short.
          </p>
          <div className="hero__meta">
            <span>Yeung Kwan Lok (Dexter)</span>
            <span>Animator #2</span>
            <span>2026</span>
          </div>
          <a
            className="hero__cta"
            href="https://drive.google.com/drive/u/2/folders/1tu56ilpd1xaF6ODcEJVlFrsHNnXIslhk"
            target="_blank"
            rel="noreferrer"
          >
            <span>Open project drive</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero__scroll">
          <span>Scroll to the log</span>
          <span aria-hidden="true">↓</span>
        </div>
      </header>

      <main>
        <section className="intro" id="about">
          <div className="intro__copy">
            <p className="section-kicker">About this log</p>
            <h2>The project behind this log</h2>
            <p>
              <em>Firmament</em> follows an elite unit into a metro station that no longer obeys
              geometry. The film is 2D hand-drawn animation on twos at 24 fps, layered over 3D
              camera-tracked environments, and it runs about four minutes.
            </p>
            <p>
              Character design, storyboard, rough and clean-up animation, colour and background.
              Felix is team lead and owns the script, sound, editing, compositing and final
              delivery. We share concept art and storyboard credit.
            </p>
          </div>

          <div className="stats" aria-label="Project at a glance">
            <div>
              <strong>4</strong>
              <span>character designs</span>
            </div>
            <div>
              <strong>33</strong>
              <span>storyboard pages</span>
            </div>
            <div>
              <strong>18</strong>
              <span>scenes</span>
            </div>
            <div>
              <strong>4:05</strong>
              <span>animatic runtime</span>
            </div>
          </div>
        </section>

        <section className="roles" id="roles">
          <div className="section-head">
            <p className="section-kicker">Who did what</p>
            <h2>The work split</h2>
          </div>

          <div className="role-grid">
            <div className="role-card role-card--dexter">
              <div className="role-card__top">
                <span className="role-card__tag">Author</span>
                <h3>Dexter</h3>
              </div>
              <p className="role-card__title">Animator #2</p>
              <ul>
                <li>
                  <b>R/A</b> Concept and character design
                </li>
                <li>
                  <b>R/A</b> Storyboard
                </li>
                <li>
                  <b>R/A</b> Rough and clean-up animation
                </li>
                <li>
                  <b>R/A</b> Colour and background
                </li>
                <li>
                  <b>R</b> Colour grade and export
                </li>
                <li>
                  <b>C</b> Script and plot, compositing
                </li>
                <li>
                  <b>I</b> Sound and music
                </li>
              </ul>
            </div>

            <div className="role-card">
              <div className="role-card__top">
                <span className="role-card__tag">Team lead</span>
                <h3>Felix</h3>
              </div>
              <p className="role-card__title">Team lead | Animator #1</p>
              <ul>
                <li>
                  <b>R/A</b> Script and plot
                </li>
                <li>
                  <b>R/A</b> Concept and character design
                </li>
                <li>
                  <b>R/A</b> Storyboard
                </li>
                <li>
                  <b>R/A</b> Sound and music
                </li>
                <li>
                  <b>R/A</b> Compositing and editing
                </li>
                <li>
                  <b>R/A</b> Colour grade and export
                </li>
                <li>
                  <b>R/A</b> Documentation, presentation and scheduling
                </li>
                <li>
                  <b>R</b> Rough animation, colour and background
                </li>
              </ul>
              <p className="role-card__note">
                Felix drew the initial character and gadget sketches, built the moodboards, wrote
                the documentation, and drew the staging and layout reference used for the 3D
                environment.
              </p>
            </div>
          </div>

          <p className="roles__note">
            Turnarounds, expression and gesture sheets, and the two style frames are Dexter&apos;s
            drawings. The RACI marks both of us as R/A on concept and storyboard. This log only
            includes weeks where Dexter produced work.
          </p>
        </section>

        <section className="log" id="log">
          <div className="section-head section-head--log">
            <div>
              <p className="section-kicker">Weekly log</p>
              <h2>From kickoff to semester wrap</h2>
            </div>
            <p className="log__count">
              {posts.length} entries | Dexter&apos;s weeks only
            </p>
          </div>

          <div className="posts">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__mark">FIRMAMENT</div>
        <p>
          Dexter&apos;s FYP production log | SM4712B | School of Creative Media, City University of
          Hong Kong
        </p>
        <p className="footer__credit">
          Character and concept work © 2026 Yeung Kwan Lok and Fong Siu Chun. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
