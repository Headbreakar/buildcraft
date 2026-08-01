'use client';

import * as React from 'react';
import { Box, Container, Typography, Card, CardContent } from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import GroupsIcon from '@mui/icons-material/Groups';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import SecurityIcon from '@mui/icons-material/Security';
import BoltIcon from '@mui/icons-material/Bolt';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AdvantageData {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const advantages: AdvantageData[] = [
  {
    id: 1,
    title: 'Premium Quality',
    description:
      'We use only the finest materials and proven construction methods to ensure lasting excellence.',
    icon: <VerifiedIcon sx={{ fontSize: 24 }} />,
  },
  {
    id: 2,
    title: 'On-Time Delivery',
    description:
      'Our systematic approach guarantees project completion within the agreed timeline, every time.',
    icon: <AccessTimeIcon sx={{ fontSize: 24 }} />,
  },
  {
    id: 3,
    title: 'Expert Team',
    description:
      'Our seasoned professionals bring decades of combined experience to every project we undertake.',
    icon: <GroupsIcon sx={{ fontSize: 24 }} />,
  },
  {
    id: 4,
    title: 'Transparent Pricing',
    description:
      'No hidden costs or surprises. We provide detailed estimates and maintain budget transparency.',
    icon: <AccountBalanceWalletIcon sx={{ fontSize: 24 }} />,
  },
  {
    id: 5,
    title: 'Safety First',
    description:
      'Industry-leading safety protocols protect our workers, clients, and communities on every job site.',
    icon: <SecurityIcon sx={{ fontSize: 24 }} />,
  },
  {
    id: 6,
    title: 'Sustainable Building',
    description:
      'Eco-conscious construction practices that minimize environmental impact without compromising quality.',
    icon: <BoltIcon sx={{ fontSize: 24 }} />,
  },
];

export default function WhyChooseUsSection() {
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
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
        '-=0.4'
      );
    },
    { scope: containerRef }
  );

  return (
    <Box
      ref={containerRef}
      id="why-choose-us"
      sx={{
        backgroundColor: '#0d0a07',
        color: '#ffffff',
        py: { xs: 8, md: 14 },
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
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
              WHY CHOOSE US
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
              color: '#ffffff',
              mb: 2.5,
            }}
          >
            The BuildCraft Advantage
          </Typography>

          {/* Subtitle Paragraph */}
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.65)',
              fontSize: { xs: '0.95rem', sm: '1.05rem' },
              lineHeight: 1.6,
            }}
          >
            What sets us apart from the competition and makes us the preferred choice for premium construction services.
          </Typography>
        </Box>

        {/* 6 Advantage Cards Grid (3 Columns on desktop, 1 column on mobile) */}
        <Box
          ref={cardsRef}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {advantages.map((item) => (
            <Card
              key={item.id}
              elevation={0}
              sx={{
                borderRadius: '16px',
                backgroundColor: '#1a140d83',
                border: '1px solid rgba(245, 166, 35, 0.08)',
                p: { xs: 3, sm: 3.5 },
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  borderColor: 'rgba(245, 166, 35, 0.35)',
                  boxShadow: '0px 16px 32px rgba(20, 12, 2, 0.5)',
                },
                '&:hover .advantage-icon-box': {
                  backgroundColor: '#F5A623',
                  color: '#000000',
                  boxShadow: '0px 6px 16px rgba(245, 166, 35, 0.3)',
                },
              }}
            >
              {/* Icon Box */}
              <Box
                className="advantage-icon-box"
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: '12px',
                  backgroundColor: 'rgba(245, 166, 35, 0.12)',
                  color: '#F5A623',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 3,
                  transition: 'background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease',
                }}
              >
                {item.icon}
              </Box>

              <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
                <Typography
                  variant="h6"
                  component="h3"
                  sx={{
                    fontWeight: 700,
                    fontSize: '1.25rem',
                    color: '#ffffff',
                    mb: 1.5,
                    fontFamily: '"Inter", sans-serif',
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.65)',
                    fontSize: '0.9rem',
                    lineHeight: 1.6,
                  }}
                >
                  {item.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
