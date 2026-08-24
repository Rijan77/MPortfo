import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import PageTransition from '../components/PageTransition';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
import { absoluteUrl, SITE_NAME } from '../data/site';

export default function Projects() {
  return (
    <PageTransition>
      <Helmet>
        <title>Projects — Rijan Acharya</title>
        <meta name="description" content="Flutter mobile apps by Rijan Acharya — AR furniture shopping, smart waste management, and flight booking." />
        <link rel="canonical" href={absoluteUrl('/projects')} />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="Projects — Rijan Acharya" />
        <meta property="og:description" content="Flutter mobile apps by Rijan Acharya — AR furniture shopping, smart waste management, and flight booking." />
        <meta property="og:image" content={absoluteUrl(projects[0].images[0])} />
        <meta property="og:url" content={absoluteUrl('/projects')} />
        <meta property="og:site_name" content={SITE_NAME} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Projects — Rijan Acharya" />
        <meta name="twitter:description" content="Flutter mobile apps by Rijan Acharya — AR furniture shopping, smart waste management, and flight booking." />
        <meta name="twitter:image" content={absoluteUrl(projects[0].images[0])} />

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Projects — Rijan Acharya',
            url: absoluteUrl('/projects'),
            hasPart: projects.map((p) => ({
              '@type': 'SoftwareApplication',
              name: p.title,
              description: p.subtitle,
              applicationCategory: 'MobileApplication',
              operatingSystem: 'Android, iOS',
              url: absoluteUrl(`/projects/${p.slug}`),
              image: absoluteUrl(p.images[0]),
            })),
          })}
        </script>
      </Helmet>

      <section style={{ padding: 'clamp(3rem, 8vw, 6rem) 1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
            style={{ marginBottom: '3.5rem', maxWidth: '600px' }}
          >
            <p style={{ color: '#06B6D4', fontFamily: "'DM Sans', sans-serif", fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Portfolio</p>
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#F1F5F9', margin: '0 0 1rem', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              Things I've Built
            </h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(0.95rem, 2vw, 1.05rem)', color: '#94A3B8', lineHeight: 1.75, margin: 0 }}>
              A collection of Flutter mobile applications — from AR-powered shopping to healthcare workflows.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

