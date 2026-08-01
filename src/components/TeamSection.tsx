'use client';

import * as React from 'react';
import { Box, Container, Typography } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import EmailIcon from '@mui/icons-material/Email';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  email: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Jonathan Mitchell',
    role: 'CEO & Founder',
    image: '/assets/images/team-1.jpg',
    bio: '25+ years leading landmark construction projects across North America.',
    email: 'j.mitchell@buildcraft.com',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Lead Architect',
    image: '/assets/images/team-2.jpg',
    bio: 'Award-winning master architect specializing in sustainable residential estates.',
    email: 's.chen@buildcraft.com',
  },
  {
    id: 3,
    name: 'Michael Rodriguez',
    role: 'Chief Engineer',
    image: '/assets/images/team-3.jpg',
    bio: 'Expert in structural resilience, foundation engineering, and precision development.',
    email: 'm.rodriguez@buildcraft.com',
  },
  {
    id: 4,
    name: 'Emily Thompson',
    role: 'Project Director',
    image: '/assets/images/team-4.jpg',
    bio: 'Oversees multi-million dollar construction timelines and quality assurance.',
    email: 'e.thompson@buildcraft.com',
  },
];

export default function TeamSection() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const headerRef = React.useRef<HTMLDivElement>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);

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
      ).fromTo(
        gridRef.current ? (gridRef.current as HTMLElement).children : [],
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out' },
        '-=0.4'
      );
    },
    { scope: containerRef }
  );

  return (
    <Box
      ref={containerRef}
      id="team"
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
        <Box ref={headerRef} sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto', mb: { xs: 6, md: 9 } }}>
          <Typography
            variant="subtitle2"
            sx={{
              color: '#F5A623',
              fontWeight: 700,
              letterSpacing: '1.5px',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              fontFamily: '"Inter", sans-serif',
              mb: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
            }}
          >
            <Box component="span" sx={{ fontWeight: 300 }}>—</Box> OUR TEAM
          </Typography>

          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontFamily: '"Playfair Display", var(--font-playfair), serif',
              fontWeight: 700,
              fontSize: { xs: '2.5rem', sm: '3.25rem', md: '3.75rem' },
              lineHeight: 1.15,
              color: '#000000',
              mb: 2.5,
            }}
          >
            Meet the Experts
          </Typography>

          <Typography 
            variant="body1" 
            sx={{ 
              color: '#6c757d', 
              fontSize: { xs: '0.95rem', sm: '1rem' }, 
              lineHeight: 1.6,
              maxWidth: 580,
              mx: 'auto'
            }}
          >
            Our talented team of professionals brings passion, expertise, and dedication to every project.
          </Typography>
        </Box>

        {/* Team Cards Grid */}
        <Box
          ref={gridRef}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: { xs: 4, md: 3.5 },
          }}
        >
          {teamMembers.map((member) => (
            <Box 
              key={member.id} 
              sx={{ 
                display: 'flex', 
                flexDirection: 'column',
                position: 'relative',
                '&:hover .hover-overlay-panel': {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
                '&:hover .static-text-footer': {
                  opacity: 0,
                  transform: 'translateY(5px)',
                }
              }}
            >
              {/* Profile Image Frame */}
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: { xs: 360, sm: 380, md: 390 },
                  borderRadius: '16px',
                  overflow: 'hidden',
                  backgroundColor: '#f5f5f5',
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    backgroundImage: `url('${member.image}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />

                {/* Dark Gradient Hover Overlay Panel */}
                <Box
                  className="hover-overlay-panel"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.7) 50%, rgba(0, 0, 0, 0) 90%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    p: 3,
                    opacity: 0,
                    transform: 'translateY(15px)',
                    transition: 'opacity 0.35s cubic-bezier(0.25, 1, 0.5, 1), transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)',
                    zIndex: 2,
                  }}
                >
                  {/* Social Handles Icons */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                    <Box component="a" href="#" sx={{ color: 'rgba(255, 255, 255, 0.7)', transition: 'color 0.2s', '&:hover': { color: '#ffffff' } }}>
                      <LinkedInIcon sx={{ fontSize: 18 }} />
                    </Box>
                    <Box component="a" href="#" sx={{ color: 'rgba(255, 255, 255, 0.7)', transition: 'color 0.2s', '&:hover': { color: '#ffffff' } }}>
                      <TwitterIcon sx={{ fontSize: 18 }} />
                    </Box>
                    <Box component="a" href={`mailto:${member.email}`} sx={{ color: 'rgba(255, 255, 255, 0.7)', transition: 'color 0.2s', '&:hover': { color: '#ffffff' } }}>
                      <EmailIcon sx={{ fontSize: 18 }} />
                    </Box>
                  </Box>

                  {/* Bio Info Description */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.75)',
                      fontSize: '0.82rem',
                      lineHeight: 1.5,
                      fontFamily: '"Inter", sans-serif',
                      mb: 2,
                    }}
                  >
                    {member.bio}
                  </Typography>

                  {/* Profile Name inside the Hover Info Layer */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      fontSize: '1rem',
                      color: '#ffffff',
                      fontFamily: '"Inter", sans-serif',
                      mb: 0.25,
                    }}
                  >
                    {member.name}
                  </Typography>

                  {/* Profile Role Title inside the Hover Info Layer */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#F5A623',
                      fontWeight: 600,
                      fontSize: '0.78rem',
                      fontFamily: '"Inter", sans-serif',
                    }}
                  >
                    {member.role}
                  </Typography>
                </Box>
              </Box>

              {/* External Static Footer Typography (Disappears smoothly on hover) */}
              <Box 
                className="static-text-footer"
                sx={{ 
                  pt: 2.25, 
                  px: 0.5,
                  opacity: 1,
                  transform: 'translateY(0)',
                  transition: 'opacity 0.3s ease, transform 0.3s ease',
                }}
              >
                <Typography
                  variant="h6"
                  component="h3"
                  sx={{
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: '#000000',
                    fontFamily: '"Inter", sans-serif',
                    mb: 0.5,
                  }}
                >
                  {member.name}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#F5A623',
                    fontWeight: 600,
                    fontSize: '0.78rem',
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  {member.role}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}