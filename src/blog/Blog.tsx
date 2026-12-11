
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { blogArticles } from "./blogData";
import "./Blog.css";

export default function Blog() {
  const { slug } = useParams();

  const article = blogArticles.find(
    (item) => item.slug === slug
  );

  useEffect(() => {
    document.title = article
      ? `${article.title} | Ourika Valley Tours `
      : "Travel Blog | Ourika Valley Tours";

    let meta = document.querySelector(
      'meta[name="description"]'
    ) as HTMLMetaElement | null;

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = article
      ? article.excerpt
      : "Discover Morocco through travel guides, Atlas Mountain destinations and authentic local culture with Ourika Valley Tours.";

  }, [article]);

  /* =====================================
     ARTICLE NOT FOUND
  ===================================== */

  if (slug && !article) {
    return (
      <main className="blog-container">
        <h1>Article not found</h1>

        <Link to="/blog" className="blog-back">
          <ArrowLeft size={16} />
          Back to blog
        </Link>
      </main>
    );
  }

  /* =====================================
     SINGLE ARTICLE PAGE
  ===================================== */

  if (article) {
    return (
      <main className="blog-container">

        <Link to="/blog" className="blog-back">
          <ArrowLeft size={16} />
          Back to blog
        </Link>

        <article className="blog-article">

          <span className="blog-category">
            {article.category}
          </span>

          <h1>{article.title}</h1>

          <div className="blog-meta">
            {article.date} · {article.readTime}
          </div>

          <img
            src={article.image}
            alt={article.title}
            className="blog-article-image"
          />

          <p className="blog-introduction">
            {article.introduction}
          </p>

          {article.sections.map((section, index) => (
            <section
              key={index}
              className="blog-content-section"
            >
              <h2>{section.heading}</h2>

              {section.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}

            </section>
          ))}

        </article>

        <div className="blog-bottom">

          <h2>Discover Morocco with Ourika Valley Tours</h2>

          <p>
            Explore authentic experiences in the Atlas Mountains.
          </p>

          <Link
            to="/experiences"
            className="blog-button"
          >
            Explore experiences
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </main>
    );
  }

  /* =====================================
     BLOG HOME PAGE
  ===================================== */

  return (
    <main className="blog-container">

    <section className="blog-hero">
  <div className="blog-hero-overlay">
    <div className="blog-hero-content">
      <span className="blog-hero-label">
        
      </span>

      <h1>
  Stories from <span>Morocco</span> of {new Date().getFullYear()}
</h1>

      <p>
        Discover the beauty of Morocco through Ourika Valley Tours . <br/>
        From breathtaking mountain landscapes and hidden valleys to authentic cultural encounters, explore the country's most remarkable destinations through unforgettable local experiences.
      </p>

      <div className="blog-hero-bottom">
  
        <span>EXPLORE MOROCCO DIFFERENTLY WITH US</span>
      </div>
    </div>
  </div>
</section>

      <section className="blog-list">

        <div className="blog-section-heading">

          <h2>Latest stories</h2>

          <span>{blogArticles.length} articles</span>

        </div>

        {/* EDITORIAL BLOG GRID */}

        <div className="blog-news-grid">

          {blogArticles.map((item, index) => (

            <Link
              to={`/blog/${item.slug}`}
              key={item.slug}
              className={`blog-news-card ${
                index === 0 ? "blog-news-featured" : ""
              }`}
            >

              {/* IMAGE */}

              <div className="blog-news-image">

                <img
                  src={item.image}
                  alt={item.title}
                  loading={index === 0 ? "eager" : "lazy"}
                />

              </div>

              {/* CARD CONTENT */}

              <div className="blog-news-content">

                <div className="blog-news-meta">

                  <span>{item.category}</span>

                  <span>·</span>

                  <span>{item.readTime}</span>

                </div>

                {/* FIRST ARTICLE: H2
                    OTHER ARTICLES: H4 */}

                {index === 0 ? (
                  <h2>{item.title}</h2>
                ) : (
                  <h4>{item.title}</h4>
                )}

                <span className="blog-news-read">
                  Read article
                  <ArrowUpRight size={15} />
                </span>

              </div>

            </Link>

          ))}

        </div>

      </section>

    </main>
  );
}
