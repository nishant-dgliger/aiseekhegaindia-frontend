import Link from "next/link";
import HomepageFeatures from "@/components/HomepageFeatures";
import BrainIcon from "@/components/BrainIcon";
import styles from "@/styles/index.module.css";

export default function HomePage() {
  return (
    <>
      <header className={`hero ${styles.heroBanner}`}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroLeft}>
              <h1 className={styles.heroTitle}>
                Building India&apos;s{" "}
                <span className={styles.heroTitleHighlight}>AI</span> Future Together
              </h1>
              <p className={styles.heroSubtitle}>AI Seekhega India, Badhega India.</p>
              <div className={styles.buttons}>
                <Link
                  className={`button button--primary button--lg ${styles.getStartedButton}`}
                  href="/docs/machine-learning/intro/"
                >
                  Start Learning
                </Link>
                <Link
                  className={`button button--secondary button--lg ${styles.contributeButton}`}
                  href="/contribute/"
                >
                  Join Community
                </Link>
              </div>
              <div className={styles.heroStats}>
                <div className={styles.statItem}>
                  <span className={styles.statNumber}>100+</span>
                  <span className={styles.statLabel}>Resources</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statNumber}>24/7</span>
                  <span className={styles.statLabel}>Support</span>
                </div>
              </div>
              <div className={styles.heroBadge}>Powered by India&apos;s AI Community</div>
            </div>
            <div className={styles.heroRight}>
              <div className={styles.heroImage}>
                <BrainIcon />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <HomepageFeatures />
        <section className={styles.topicsSection}>
          <div className="container">
            <h2 className={styles.sectionTitle}>Explore Topics</h2>
            <div className={styles.topicsGrid}>
              {[
                {
                  title: "Machine Learning",
                  body: "Learn about supervised, unsupervised, and reinforcement learning algorithms, evaluation metrics, and practical applications.",
                  href: "/docs/machine-learning/intro/",
                  cta: "Explore Machine Learning →",
                },
                {
                  title: "Deep Learning",
                  body: "Dive into neural networks, CNNs, RNNs, transformers, and advanced architectures driving AI breakthroughs.",
                  href: "/docs/deep-learning/intro/",
                  cta: "Explore Deep Learning →",
                },
                {
                  title: "Language Models",
                  body: "Understand LLMs, tokenization, fine-tuning techniques, prompt engineering, and emerging capabilities.",
                  href: "/docs/language-models/intro/",
                  cta: "Explore Language Models →",
                },
                {
                  title: "Resources",
                  body: "Find curated datasets, libraries, research papers, and tutorials to support your learning and projects.",
                  href: "/docs/resources/intro/",
                  cta: "Explore Resources →",
                },
              ].map((topic) => (
                <div key={topic.title} className={styles.topicCard}>
                  <h3>{topic.title}</h3>
                  <p>{topic.body}</p>
                  <Link href={topic.href} className={styles.topicLink}>
                    {topic.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className="container">
            <div className={styles.ctaContent}>
              <h2>Join Our Community</h2>
              <p>
                Contribute to the platform, share your expertise, and help build a comprehensive
                resource for AI and ML practitioners around the world.
              </p>
              <div className={styles.ctaButtons}>
                <Link className="button button--primary button--lg" href="/contribute/">
                  Learn How to Contribute
                </Link>
                <a
                  className="button button--secondary button--lg"
                  href="https://github.com/ai-ml-community/ai-ml-docs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Repository
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
