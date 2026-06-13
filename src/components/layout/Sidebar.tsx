'use client';

import {
  Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Box, Typography, Divider,
} from '@mui/material';
import {
  LayoutDashboard, Users, Calendar, Stethoscope, Bed, Pill,
  FlaskConical, Receipt, Package, BarChart3, Settings,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import NextLink from 'next/link';
import HospitalLogo from '@/components/common/HospitalLogo';
import { APP_NAME, HOSPITAL_NAME, COLORS, NAV_ITEMS } from '@/constants';

const DRAWER_WIDTH = 260;

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard, Users, Calendar, Stethoscope, Bed, Pill,
  FlaskConical, Receipt, Package, BarChart3, Settings,
};

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 40, height: 40, borderRadius: 2,
            bgcolor: COLORS.surface, display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <HospitalLogo size={28} />
        </Box>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2, color: COLORS.text }}>
            {APP_NAME}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
            {HOSPITAL_NAME}
          </Typography>
        </Box>
      </Box>
      <Divider />
      <List sx={{ flex: 1, px: 1.5, py: 1 }}>
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = item.path === '/' ? pathname === '/' : pathname.startsWith(item.path);
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={NextLink}
                href={item.path}
                onClick={onMobileClose}
                sx={{
                  borderRadius: 2,
                  py: 1,
                  bgcolor: isActive ? `${COLORS.primary}12` : 'transparent',
                  color: isActive ? COLORS.primary : COLORS.text,
                  '&:hover': { bgcolor: isActive ? `${COLORS.primary}18` : `${COLORS.primary}08` },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: isActive ? COLORS.primary : COLORS.textSecondary }}>
                  <Icon size={20} />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: isActive ? 600 : 500 }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography variant="caption" color="text.secondary">
          Version 1.0.0 | Demo Prototype
        </Typography>
      </Box>
    </Box>
  );

  return (
    <>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' },
        }}
      >
        {drawerContent}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', lg: 'block' },
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', border: 'none' },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </>
  );
}

export { DRAWER_WIDTH };
