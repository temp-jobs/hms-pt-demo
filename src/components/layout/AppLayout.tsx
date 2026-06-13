'use client';

import { useState } from 'react';
import { Box } from '@mui/material';
import { Toaster } from 'react-hot-toast';
import Sidebar, { DRAWER_WIDTH } from './Sidebar';
import Navbar from './Navbar';
import { COLORS } from '@/constants';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: COLORS.background }}>
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', width: { lg: `calc(100% - ${DRAWER_WIDTH}px)` } }}>
        <Navbar onMenuClick={() => setMobileOpen(true)} />
        <Box component="main" sx={{ flex: 1, p: { xs: 2, sm: 3 }, overflow: 'auto' }}>
          {children}
        </Box>
      </Box>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { borderRadius: 8, fontSize: '0.875rem' },
          success: { style: { background: COLORS.success, color: '#fff' } },
          error: { style: { background: COLORS.error, color: '#fff' } },
        }}
      />
    </Box>
  );
}
