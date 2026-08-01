'use client';

import * as React from 'react';
import { Box, Container, Typography, Card, CardContent } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import ApartmentIcon from '@mui/icons-material/Apartment';
import HomeRepairServiceIcon from '@mui/icons-material/HomeRepairService';
import ArchitectureIcon from '@mui/icons-material/Architecture';
import PaletteIcon from '@mui/icons-material/Palette';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ServiceCardData {
  id: number;
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

const services: ServiceCardData[] = [
  {
    id: 1,
    title: 'Residential Construction',
    description:
      'Crafting dream homes with precision engineering and premium materials. From single-family homes to luxury estates.',
    image: '/assets/images/service-1.jpg',
    icon: <HomeIcon sx={{ fontSize: 20 }} />,
  },
  {
    id: 2,
    title: 'Commercial Construction',
    description:
      'Building modern commercial spaces that drive business growth. Office buildings, retail centers, and mixed-use developments.',
    image: '/assets/images/service-2.jpg',
    icon: <ApartmentIcon sx={{ fontSize: 20 }} />,
  },
  {
    id: 3,
    title: 'Renovation & Remodeling',
    description:
      'Transforming existing spaces with innovative design and expert craftsmanship. Complete interior and exterior renovations.',
    image: '/assets/images/service-3.jpg',
    icon: <HomeRepairServiceIcon sx={{ fontSize: 20 }} />,
  },
  {
    id: 4,
    title: 'Interior Design',
    description:
      'Creating stunning interiors that blend aesthetics with functionality. Customized design solutions for every space.',
    image: '/assets/images/service-4.jpg',
    icon: <PaletteIcon sx={{ fontSize: 20 }} />,
  },
  {
    id: 5,
    title: 'Architecture & Planning',
    description:
      'Innovative architectural designs that push boundaries while respecting environmental and structural principles.',
    image: '/assets/images/service-5.jpg',
    icon: <ArchitectureIcon sx={{ fontSize: 20 }} />,
  },
  {
    id: 6,
    title: 'Project Management',
    description:
      'End-to-end project oversight ensuring timely delivery, budget adherence, and quality standards at every phase.',
    image: '/assets/images/service-6.jpg',
    icon: <AssignmentTurnedInIcon sx={{ fontSize: 20 }} />,
  },
];

export default function ServicesSection() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const headerRef = React.useRef<HTMLDivElement>(null);
  const cardsRef = React.useRef<HTMLDivElement>(null);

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
        cardsRef.current ? (cardsRef.current as HTMLElement).children : [],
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
      id="services"
      sx={{
        backgroundColor: '#f8f9fa',
        color: '#1a1a1a',
        py: { xs: 8, md: 14 },
        position: 'relative',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 3, md: 6, lg: 8 } }}>
        {/* Section Header */}
        <Box ref={headerRef} sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto', mb: { xs: 6, md: 9 } }}>
          {/* Subtitle Badge */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1.5,
              mb: 2,
            }}
          >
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
              OUR SERVICES
            </Typography>
            <Box sx={{ width: 24, height: 2, backgroundColor: '#F5A623' }} />
          </Box>

          {/* Section Main Title */}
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
            What We Offer
          </Typography>

          {/* Subtitle Paragraph */}
          <Typography
            variant="body1"
            sx={{
              color: '#6c757d',
              fontSize: { xs: '0.95rem', sm: '1.05rem' },
              lineHeight: 1.6,
            }}
          >
            Comprehensive construction services tailored to transform your ideas into extraordinary built environments.
          </Typography>
        </Box>

        {/* 6 Services Cards Grid */}
        <Box
          ref={cardsRef}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {services.map((service) => (
            <Card
              key={service.id}
              elevation={0}
              sx={{
                borderRadius: '16px',
                backgroundColor: '#ffffff',
                border: '1px solid rgba(0, 0, 0, 0.06)',
                boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)',
                overflow: 'visible',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: '0px 20px 40px rgba(0, 0, 0, 0.08)',
                },
                '&:hover .learn-more': {
                  opacity: 1,
                },
                '&:hover .service-icon-box': {
                  backgroundColor: '#F5A623',
                  color: '#000000',
                  boxShadow: '0px 6px 16px rgba(0, 0, 0, 0.15)',
                },
              }}
            >
              {/* Card Image Wrapper with Higher Z-Index */}
              <Box 
                sx={{ 
                  position: 'relative', 
                  width: '100%', 
                  height: 220, 
                  borderTopLeftRadius: '16px', 
                  borderTopRightRadius: '16px', 
                  overflow: 'hidden',
                  zIndex: 1,
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    backgroundImage: `url('${service.image}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundColor: '#e5e7eb',
                    transition: 'transform 0.5s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    },
                  }}
                />
              </Box>

              {/* Floating Icon Box with Transparent BG, White Border & High Z-Index */}
              <Box
                className="service-icon-box"
                sx={{
                  position: 'absolute',
                  top: 196, // Placed dynamically relative to card (220px image height - 24px offset)
                  left: 24,
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  backgroundColor: 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10,
                  border: '2px solid #ffffff',
                  boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.15)',
                  color: '#F5A623',
                  transition: 'background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                  '& .MuiSvgIcon-root': {
                    color: 'inherit',
                  },
                }}
              >
                {service.icon}
              </Box>

              {/* Card Content */}
              <CardContent sx={{ pt: 4, px: 3, pb: 3.5, flexGrow: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 }}>
                <Typography
                  variant="h6"
                  component="h3"
                  sx={{
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    color: '#0e1013',
                    mb: 1.5,
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  {service.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#6c757d',
                    fontSize: '0.9rem',
                    lineHeight: 1.6,
                    mb: 2,
                  }}
                >
                  {service.description}
                </Typography>

                {/* Learn More Link */}
                <Box
                  className="learn-more"
                  sx={{
                    mt: 'auto',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    color: '#F5A623',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    fontFamily: '"Inter", sans-serif',
                    cursor: 'pointer',
                    opacity: 0,
                    transition: 'opacity 0.3s ease, gap 0.3s ease',
                    width: 'fit-content',
                    '&:hover': {
                      opacity: 1,
                      gap: 1.25,
                    },
                  }}
                >
                  Learn More
                  <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}