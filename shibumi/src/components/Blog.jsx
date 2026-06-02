// Blog.js - journal / blog section
// Shows 3 blog cards with pics, dates, titles,
// short text, and "Read More" links.

// Blog post data
const blogPosts = [
  {
    image: './images/blog-1.jpg',
    date: 'March 15, 2026',
    title: 'The Art of Japanese Tea Ceremony',
    excerpt: 'Discover the centuries-old tradition of chanoyu and how the right ceramics can transform your tea ritual into a meditation practice.',
  },
  {
    image: './images/blog-2.jpg',
    date: 'February 28, 2026',
    title: 'Behind the Kiln: A Day with Master Potter Tanaka',
    excerpt: "Join us as we spend a day with Tanaka-san, one of Shigaraki's most respected potters, and witness the magic of the firing process.",
  },
  {
    image: './images/blog-3.jpg',
    date: 'February 10, 2026',
    title: 'Styling Your Home with Wabi-Sabi Principles',
    excerpt: 'Learn how to embrace imperfection and create a home that celebrates authenticity, natural materials, and mindful living.',
  },
];

function Blog() {
  return (
    <section className="blog" id="blog">
      <div className="container">
        {/* Header */}
        <div className="blog-header">
          <div>
            <span className="section-tag">Journal</span>
            <h2 className="section-title">Stories from the Studio</h2>
          </div>
          <a href="#!" className="link-arrow">
            View All Stories <span className="arrow-icon" />
          </a>
        </div>

        {/* Blog cards grid */}
        <div className="blog-grid">
          {blogPosts.map((post, index) => (
            <article className="blog-card" key={index}>
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="blog-content">
                <span className="blog-date">{post.date}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href="#!" className="blog-link">Read More</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;
