'use client';

import * as React from 'react';
import { Box, Container, Typography, IconButton, Avatar, Rating } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface TestimonialItem {
  id: number;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
}

const testimonials: TestimonialItem[] = [
  {
    id: 1,
    quote:
      '"Their innovative approach to construction and project management set them apart. BuildCraft handled our mixed-use development with professionalism and precision from start to finish."',
    name: 'Robert Chen',
    role: 'Director, Pacific Holdings',
    avatar: '/assets/images/avatar-1.jpg',
    rating: 5,
  },
  {
    id: 2,
    quote:
      '"BuildCraft delivered our luxury residential villa project three weeks ahead of schedule without compromising on a single detail. Exceptional craftsmanship and communication."',
    name: 'Sarah Jenkins',
    role: 'Managing Partner, Apex Realty',
    avatar: '/assets/images/avatar-2.jpg',
    rating: 5,
  },
  {
    id: 3,
    quote:
      '"Working with BuildCraft on our 280,000 sq ft commercial center was a masterclass in efficiency. Transparent pricing, top-tier engineering, and complete reliability."',
    name: 'Michael Vance',
    role: 'CEO, Vance Enterprises',
    avatar: '/assets/images/avatar-3.jpg',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const headerRef = React.useRef<HTMLDivElement>(null);
  const cardRef = React.useRef<HTMLDivElement>(null);
  const isAnimatingRef = React.useRef(false);

  // GSAP Entrance Animation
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
        cardRef.current,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.3'
      );
    },
    { scope: containerRef }
  );

  // Smooth, premium card transition when index changes
  const animateTransition = (newIndex: number) => {
    if (newIndex === currentIndex || isAnimatingRef.current) return;
    const card = cardRef.current;
    if (!card) return;

    isAnimatingRef.current = true;
    const direction = newIndex > currentIndex ? 1 : -1;

    gsap.to(card, {
      opacity: 0,
      y: -14,
      x: direction * -24,
      scale: 0.965,
      filter: 'blur(6px)',
      duration: 0.45,
      ease: 'power2.inOut',
      onComplete: () => {
        setCurrentIndex(newIndex);

        gsap.fromTo(
          card,
          { opacity: 0, y: 14, x: direction * 24, scale: 0.965, filter: 'blur(6px)' },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.85,
            ease: 'expo.out',
          }
        );

        gsap.fromTo(
          card.children,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.07,
            delay: 0.12,
            ease: 'power3.out',
            onComplete: () => {
              isAnimatingRef.current = false;
            },
          }
        );
      },
    });
  };

  const handlePrev = () => {
    const nextIdx = currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1;
    animateTransition(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1;
    animateTransition(nextIdx);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <Box
      ref={containerRef}
      id="testimonials"
      sx={{
        backgroundColor: '#f8f9fa',
        color: '#1a1a1a',
        py: { xs: 8, md: 14 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box ref={headerRef} sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto', mb: { xs: 6, md: 8 } }}>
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
              TESTIMONIALS
            </Typography>
            <Box sx={{ width: 24, height: 2, backgroundColor: '#F5A623' }} />
          </Box>

          {/* Section Main Title */}
          <Typography
            variant="h2"
            component="h2"
            sx={{
              fontFamily: '"Playfair Display", var(--font-playfair), serif',
              fontWeight: 700,
              fontSize: { xs: '2.25rem', sm: '3rem', md: '3.5rem' },
              lineHeight: 1.15,
              color: '#0e1013',
              mb: 2.5,
            }}
          >
            What Our Clients Say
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
            Hear from the people who&apos;ve experienced the BuildCraft difference firsthand.
          </Typography>
        </Box>

        {/* Testimonial Card Container */}
        <Box sx={{ maxWidth: 840, mx: 'auto' }}>
          <Box
            ref={cardRef}
            sx={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              p: { xs: 4, sm: 6, md: 7 },
              boxShadow: '0px 20px 50px rgba(0, 0, 0, 0.06)',
              border: '1px solid rgba(0, 0, 0, 0.05)',
              textAlign: 'center',
              position: 'relative',
              willChange: 'transform, opacity, filter',
            }}
          >
            {/* Quote Icon */}
            <FormatQuoteIcon
              sx={{
                fontSize: { xs: 44, md: 52 },
                color: 'rgba(245, 166, 35, 0.35)',
                transform: 'rotate(180deg)',
                mb: 2,
              }}
            />

            {/* Rating Stars */}
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
              <Rating value={currentTestimonial.rating} readOnly precision={0.5} sx={{ color: '#F5A623' }} />
            </Box>

            {/* Testimonial Quote */}
            <Typography
              variant="h5"
              component="p"
              sx={{
                fontFamily: '"Playfair Display", var(--font-playfair), serif',
                fontStyle: 'italic',
                fontWeight: 100,
                fontSize: { xs: '0.8rem', sm: '1rem', md: '1.2rem' },
                lineHeight: 1.6,
                color: '#2a2d32',
                maxWidth: 720,
                mx: 'auto',
                mb: 4,
              }}
            >
              {currentTestimonial.quote}
            </Typography>

            {/* Avatar & Client Details */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
              <Avatar
                src={currentTestimonial.avatar}
                alt={currentTestimonial.name}
                sx={{
                  width: 58,
                  height: 58,
                  border: '2px solid #F5A623',
                  boxShadow: '0px 4px 12px rgba(245, 166, 35, 0.25)',
                }}
              />
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    color: '#0e1013',
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  {currentTestimonial.name}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: '#F5A623',
                    fontWeight: 600,
                    fontSize: '0.825rem',
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  {currentTestimonial.role}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Navigation Arrows & Dot Indicators */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              mt: 4,
            }}
          >
            {/* Left Prev Arrow */}
            <IconButton
              onClick={handlePrev}
              sx={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                border: '1px solid #e0e0e0',
                color: '#333333',
                boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: '#F5A623',
                  borderColor: '#F5A623',
                  color: '#000000',
                  boxShadow: '0px 6px 16px rgba(245, 166, 35, 0.35)',
                },
              }}
            >
              <ArrowBackIcon sx={{ fontSize: 18 }} />
            </IconButton>

            {/* Pagination Dots */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {testimonials.map((_, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <Box
                    key={idx}
                    onClick={() => animateTransition(idx)}
                    sx={{
                      width: isActive ? 24 : 8,
                      height: 8,
                      borderRadius: '4px',
                      backgroundColor: isActive ? '#F5A623' : '#d1d5db',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: '#F5A623',
                      },
                    }}
                  />
                );
              })}
            </Box>

            {/* Right Next Arrow */}
            <IconButton
              onClick={handleNext}
              sx={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                border: '1px solid #e0e0e0',
                color: '#333333',
                boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: '#F5A623',
                  borderColor: '#F5A623',
                  color: '#000000',
                  boxShadow: '0px 6px 16px rgba(245, 166, 35, 0.35)',
                },
              }}
            >
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}