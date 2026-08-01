'use client';

import * as React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const stats = [
  { value: '850+', label: 'Projects Completed' },
  { value: '25+', label: 'Years Experience' },
  { value: '200+', label: 'Expert Team Members' },
  { value: '98%', label: 'Client Satisfaction' },
];

export default function StatsSection() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const statsRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        statsRef.current ? (statsRef.current as HTMLElement).children : [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <Box
      ref={containerRef}
      sx={{
        backgroundColor: '#0d0a07',
        py: { xs: 7, md: 10 },
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
      }}
    >
      <Container maxWidth="lg">
        <Box
          ref={statsRef}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: { xs: 5, md: 4 },
          }}
        >
          {stats.map((stat, index) => (
            <Box
              key={index}
              sx={{
                textAlign: { xs: 'center', md: 'left' },
                position: 'relative',
                '&:not(:last-child)::after': {
                  content: '""',
                  display: { xs: 'none', md: 'block' },
                  position: 'absolute',
                  right: 0,
                  top: '10%',
                  height: '80%',
                  width: '1px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                },
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  color: '#F5A623',
                  fontWeight: 800,
                  fontSize: { xs: '2.5rem', sm: '3.25rem', md: '3.75rem' },
                  lineHeight: 1.05,
                  letterSpacing: '-1px',
                  mb: 0.75,
                  fontFamily: '"Inter", sans-serif',
                }}
              >
                {stat.value}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: 'rgba(255, 255, 255, 0.65)',
                  fontWeight: 500,
                  fontSize: { xs: '0.875rem', sm: '1rem' },
                  fontFamily: '"Inter", sans-serif',
                }}
              >
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
