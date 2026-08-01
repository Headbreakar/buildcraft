'use client';

import * as React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const partners = [
  { name: 'TCS', logo: '/assets/images/partner-1.png' },
  { name: 'Deloitte', logo: '/assets/images/partner-2.png' },
  { name: 'Zoho', logo: '/assets/images/partner-3.png' },
  { name: 'Systems Limited', logo: '/assets/images/partner-4.png' },
  { name: 'Habib Bank', logo: '/assets/images/partner-5.png' },
];

export default function PartnersSection() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const logosRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        logosRef.current ? (logosRef.current as HTMLElement).children : [],
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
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
        backgroundColor: '#f8f9fa',
        py: { xs: 6, md: 8 },
        borderTop: '1px solid rgba(0, 0, 0, 0.05)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
      }}
    >
      <Container maxWidth="lg">
        {/* Section Tagline */}
        <Typography
          variant="subtitle2"
          sx={{
            textAlign: 'center',
            color: '#888888',
            fontWeight: 700,
            letterSpacing: '2px',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            fontFamily: '"Inter", sans-serif',
            mb: 5,
          }}
        >
          TRUSTED BY INDUSTRY LEADERS
        </Typography>

        {/* Partners Logos Grid */}
        <Box
          ref={logosRef}
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: { xs: 4, sm: 5, md: 6 }, // Increased gap for a more open layout
          }}
        >
          {partners.map((partner, idx) => (
            <Box
              key={idx}
              sx={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                // Sizable footprint to give assets plenty of canvas room
                width: { xs: 'calc(50% - 16px)', sm: 190, md: 230 }, 
                height: 110, 
                backgroundColor: 'transparent', // Removed card background to break them free
                opacity: 0,
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                
                '&:hover': {
                  transform: 'translateY(-6px)', // Enhanced float movement
                  '& .partner-img': {
                    transform: 'scale(1.08)', // Allows assets to expand out beautifully
                  },
                },
              }}
            >
              {/* Maximized boundaries so they fill out the empty space and no longer look compacted */}
              <Box
                sx={{
                  position: 'relative',
                  width: '95%', // Boosted edge space
                  height: '80%', // Boosted vertical scale
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box
                  component="img"
                  className="partner-img"
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
                  }}
                />
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}