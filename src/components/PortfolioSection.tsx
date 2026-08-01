'use client';

import * as React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type CategoryType = 'All' | 'Commercial' | 'Residential' | 'Hospitality';

interface ProjectItem {
  id: number;
  title: string;
  category: 'Commercial' | 'Residential' | 'Hospitality';
  location: string;
  area: string;
  year: string;
  image: string;
}

const projects: ProjectItem[] = [
  { id: 1, title: 'Skyline Tower', category: 'Commercial', location: 'Manhattan, NY', area: '450,000 sq ft', year: '2024', image: '/assets/images/project-1.jpg' },
  { id: 2, title: 'Azure Villa & Residences', category: 'Residential', location: 'Malibu, CA', area: '12,500 sq ft', year: '2023', image: '/assets/images/project-2.jpg' },
  { id: 3, title: 'Apex Business Center', category: 'Commercial', location: 'Austin, TX', area: '280,000 sq ft', year: '2024', image: '/assets/images/project-3.jpg' },
  { id: 4, title: 'Grand Horizon Resort', category: 'Hospitality', location: 'Miami, FL', area: '320,000 sq ft', year: '2023', image: '/assets/images/project-4.jpg' },
  { id: 5, title: 'Modern Minimalist Estate', category: 'Residential', location: 'Aspen, CO', area: '8,400 sq ft', year: '2024', image: '/assets/images/project-5.jpg' },
  { id: 6, title: 'Lumina Commercial Hub', category: 'Commercial', location: 'Chicago, IL', area: '190,000 sq ft', year: '2023', image: '/assets/images/project-6.jpg' },
];

const filterCategories: CategoryType[] = ['All', 'Commercial', 'Residential', 'Hospitality'];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = React.useState<CategoryType>('All');
  const containerRef = React.useRef<HTMLDivElement>(null);
  const headerRef = React.useRef<HTMLDivElement>(null);
  const filterRef = React.useRef<HTMLDivElement>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);

  // Initial Entry Animation
  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      });

      tl.fromTo(
        headerRef.current ? (headerRef.current as HTMLElement).children : [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out' }
      )
        .fromTo(
          filterRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.3'
        )
        .fromTo(
          '.portfolio-card-wrapper',
          { opacity: 0, y: 40, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.08, ease: 'power4.out' },
          '-=0.3'
        );
    },
    { scope: containerRef }
  );

  // Cinematic Filter Animation Sequence
  useGSAP(
    () => {
      projects.forEach((project) => {
        const cardSelector = `#project-card-${project.id}`;
        const isMatch = activeCategory === 'All' || project.category === activeCategory;

        if (isMatch) {
          gsap.to(cardSelector, {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: 'power3.out',
            display: 'block',
            overwrite: 'auto',
          });
        } else {
          gsap.to(cardSelector, {
            opacity: 0,
            scale: 0.85,
            duration: 0.4,
            ease: 'power3.inOut',
            display: 'none',
            overwrite: 'auto',
          });
        }
      });
    },
    { dependencies: [activeCategory], scope: containerRef }
  );

  return (
    <Box
      ref={containerRef}
      id="projects"
      sx={{
        backgroundColor: '#ffffff',
        color: '#1a1a1a',
        py: { xs: 8, md: 14 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth={false} sx={{ maxWidth: 1350 }}>
        {/* Section Header */}
        <Box ref={headerRef} sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto', mb: 5 }}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: 2 }}>
            <Box sx={{ width: 24, height: 2, backgroundColor: '#F5A623' }} />
            <Typography
              variant="subtitle2"
              sx={{
                color: '#F5A623',
                fontWeight: 700,
                letterSpacing: '1.5px',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                fontFamily: '"Inter", sans-serif',
              }}
            >
              OUR PORTFOLIO
            </Typography>
            <Box sx={{ width: 24, height: 2, backgroundColor: '#F5A623' }} />
          </Box>

          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontFamily: '"Playfair Display", var(--font-playfair), serif',
              fontWeight: 800,
              fontSize: { xs: '2.25rem', sm: '3rem', md: '3.5rem' },
              lineHeight: 1.15,
              color: '#0e1013',
              mb: 2.5,
            }}
          >
            Featured Projects
          </Typography>

          <Typography variant="body1" sx={{ color: '#6c757d', fontSize: { xs: '0.95rem', sm: '1.05rem' }, lineHeight: 1.6 }}>
            Explore our portfolio of completed projects showcasing our commitment to quality, innovation, and architectural excellence.
          </Typography>
        </Box>

        {/* Restored Original Filter Colors with New Fluid Transitions */}
        <Box
          ref={filterRef}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: { xs: 1.5, sm: 2 },
            flexWrap: 'wrap',
            mb: { xs: 5, md: 7 },
          }}
        >
          {filterCategories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <Button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                sx={{
                  px: 3,
                  py: 0.9,
                  borderRadius: '24px',
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  fontFamily: '"Inter", sans-serif',
                  backgroundColor: isSelected ? '#F5A623' : 'transparent',
                  color: isSelected ? '#000000' : '#555555',
                  border: isSelected ? '1px solid #F5A623' : '1px solid #e0e0e0',
                  boxShadow: isSelected ? '0px 4px 14px rgba(245, 166, 35, 0.35)' : 'none',
                  transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1), transform 0.2s ease',
                  '&:hover': {
                    backgroundColor: isSelected ? '#e0951a' : 'rgba(245, 166, 35, 0.08)',
                    borderColor: '#F5A623',
                    color: isSelected ? '#000000' : '#F5A623',
                    transform: 'translateY(-2px)',
                  },
                  '&:active': {
                    transform: 'translateY(0)',
                  },
                }}
              >
                {cat}
              </Button>
            );
          })}
        </Box>

        {/* Projects Grid Wrapper */}
        <Box
          ref={gridRef}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
            alignItems: 'start',
          }}
        >
          {projects.map((project) => (
            <Box
              key={project.id}
              id={`project-card-${project.id}`}
              className="portfolio-card-wrapper"
              sx={{
                position: 'relative',
                height: 460,
                borderRadius: '20px',
                overflow: 'hidden',
                cursor: 'pointer',
                boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.08)',
                '&:hover .project-bg': {
                  transform: 'scale(1.06)',
                },
                '&:hover .project-overlay': {
                  opacity: 1,
                },
                '&:hover .project-content': {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
              }}
            >
              {/* Background Image */}
              <Box
                className="project-bg"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `url('${project.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundColor: '#2a2d32',
                  transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
                }}
              />

              {/* Gradient Overlay */}
              <Box
                className="project-overlay"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.1) 100%)',
                  opacity: 0,
                  transition: 'opacity 0.4s ease',
                }}
              />

              {/* Restored Original Amber Pill Tag */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 20,
                  left: 20,
                  backgroundColor: '#F5A623',
                  color: '#000000',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  fontFamily: '"Inter", sans-serif',
                  px: 1.75,
                  py: 0.5,
                  borderRadius: '12px',
                  boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.15)',
                  zIndex: 2,
                }}
              >
                {project.category}
              </Box>

              {/* Bottom Content Area */}
              <Box
                className="project-content"
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  p: 3,
                  color: '#ffffff',
                  zIndex: 2,
                  opacity: 0,
                  transform: 'translateY(16px)',
                  transition: 'opacity 0.4s cubic-bezier(0.25, 1, 0.5, 1), transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                }}
              >
                <Typography variant="h5" component="h3" sx={{ fontWeight: 700, fontSize: '1.35rem', color: '#ffffff', mb: 0.75, fontFamily: '"Inter", sans-serif' }}>
                  {project.title}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: '#F5A623', mb: 2 }}>
                  <LocationOnIcon sx={{ fontSize: 16 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.85rem', fontWeight: 500, fontFamily: '"Inter", sans-serif' }}>
                    {project.location}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, pt: 1.5, borderTop: '1px solid rgba(255, 255, 255, 0.15)' }}>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.55)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', display: 'block', fontFamily: '"Inter", sans-serif', mb: 0.25 }}>
                      AREA
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem', color: '#ffffff', fontFamily: '"Inter", sans-serif' }}>
                      {project.area}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.55)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', display: 'block', fontFamily: '"Inter", sans-serif', mb: 0.25 }}>
                      YEAR
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem', color: '#ffffff', fontFamily: '"Inter", sans-serif' }}>
                      {project.year}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}