'use client';

import * as React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const features = [
  'Licensed and insured professionals',
  'Comprehensive project planning',
  'Sustainable building practices',
  'State-of-the-art equipment',
  '24/7 project monitoring',
  'Industry-leading warranty',
];

export default function AboutSection() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const imageRef = React.useRef<HTMLDivElement>(null);
  const badgeRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      });

      tl.fromTo(
        imageRef.current,
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }
      )
        .fromTo(
          badgeRef.current,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' },
          '-=0.4'
        )
        .fromTo(
          contentRef.current ? (contentRef.current as HTMLElement).children : [],
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out' },
          '-=0.5'
        );
    },
    { scope: containerRef }
  );

  return (
    <Box
      ref={containerRef}
      id="about"
      sx={{
        backgroundColor: '#ffffff',
        color: '#1a1a1a',
        py: { xs: 8, md: 14 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            gap: { xs: 6, md: 8 },
          }}
        >
          {/* Left Column: Image with Badge */}
          <Box
            sx={{
              flex: '1 1 50%',
              position: 'relative',
              width: '100%',
              maxWidth: { xs: '100%', md: '540px' },
            }}
          >
            {/* Main Architectural Blueprint Image Box */}
            <Box
              ref={imageRef}
              sx={{
                width: '100%',
                aspectRatio: 16 / 9,
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0px 20px 40px rgba(0, 0, 0, 0.12)',
                backgroundImage: `url('/assets/images/photo-1503387762-592deb58ef4e.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundColor: '#2a2d32',
              }}
            />

            {/* Floating Experience Badge */}
            <Box
              ref={badgeRef}
              sx={{
                position: 'absolute',
                bottom: { xs: -24, md: -28 },
                right: { xs: 16, sm: 32, md: -20 },
                backgroundColor: '#f5a623',
                color: '#000000',
                borderRadius: '16px',
                p: { xs: 2.5, sm: 3 },
                textAlign: 'center',
                boxShadow: '0px 12px 30px rgba(245, 166, 35, 0.35)',
                minWidth: { xs: 120, sm: 140 },
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '2rem', sm: '2.5rem' },
                  lineHeight: 1,
                  letterSpacing: '-1px',
                  mb: 0.5,
                  fontFamily: '"Inter", sans-serif',
                }}
              >
                25+
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: '0.75rem', sm: '0.85rem' },
                  lineHeight: 1.2,
                  display: 'block',
                }}
              >
                Years of
                <br />
                Excellence
              </Typography>
            </Box>
          </Box>

          {/* Right Column: About Content */}
          <Box
            ref={contentRef}
            sx={{
              flex: '1 1 50%',
              pt: { xs: 2, md: 0 },
            }}
          >
            {/* Tagline */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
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
                ABOUT BUILDCRAFT
              </Typography>
            </Box>

            {/* Main Section Title */}
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontFamily: '"Playfair Display", var(--font-playfair), serif',
                fontWeight: 800,
                fontSize: { xs: '2rem', sm: '2.75rem', md: '3.25rem' },
                lineHeight: 1.15,
                color: '#0e1013',
                mb: 3,
              }}
            >
              Building the Future <br />
              <Box component="span" sx={{ color: '#F5A623' }}>
                With Excellence
              </Box>
            </Typography>

            {/* Paragraph 1 */}
            <Typography
              variant="body1"
              sx={{
                color: '#5a626a',
                fontSize: { xs: '0.95rem', sm: '1rem' },
                lineHeight: 1.7,
                mb: 2,
              }}
            >
              Since 1999, BuildCraft has been at the forefront of the construction industry, delivering premium projects that stand the test of time. Our team of expert architects, engineers, and project managers work seamlessly to transform your vision into architectural masterpieces.
            </Typography>

            {/* Paragraph 2 */}
            <Typography
              variant="body1"
              sx={{
                color: '#5a626a',
                fontSize: { xs: '0.95rem', sm: '1rem' },
                lineHeight: 1.7,
                mb: 4,
              }}
            >
              We combine cutting-edge technology with time-tested craftsmanship to create spaces that inspire, function beautifully, and exceed expectations at every level.
            </Typography>

            {/* Feature Bullet Points (2 Columns) */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                gap: 2,
                mb: 4.5,
              }}
            >
              {features.map((feature, idx) => (
                <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                  <CheckCircleIcon sx={{ color: '#F5A623', fontSize: 20 }} />
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#2c3238',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                    }}
                  >
                    {feature}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* CTA Button */}
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                backgroundColor: '#F5A623',
                color: '#000000',
                fontWeight: 700,
                fontSize: '0.95rem',
                textTransform: 'none',
                px: 3.5,
                py: 1.4,
                borderRadius: '6px',
                boxShadow: '0px 6px 20px rgba(245, 166, 35, 0.3)',
                '&:hover': {
                  backgroundColor: '#e0951a',
                },
              }}
            >
              Discover More
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
