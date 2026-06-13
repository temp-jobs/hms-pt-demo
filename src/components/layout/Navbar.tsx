'use client';

import { useState } from 'react';
import {
  AppBar, Toolbar, IconButton, Box, Typography, InputBase, Badge,
  Menu, MenuItem, Avatar, Divider, Breadcrumbs, Link,
} from '@mui/material';
import {
  Menu as MenuIcon, Search, Bell, ChevronRight, Home,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import NextLink from 'next/link';
import dayjs from 'dayjs';
import { COLORS, NAV_ITEMS } from '@/constants';
import { useHMSStore } from '@/store';
import { DRAWER_WIDTH } from './Sidebar';

interface NavbarProps {
  onMenuClick: () => void;
}

const pathLabels: Record<string, string> = {
  patients: 'Patients',
  appointments: 'Appointments',
  doctors: 'Doctors',
  ipd: 'IPD & Beds',
  pharmacy: 'Pharmacy',
  laboratory: 'Laboratory',
  billing: 'Billing',
  inventory: 'Inventory',
  reports: 'Reports',
  settings: 'Settings',
  add: 'Add New',
  book: 'Book Appointment',
};

export default function Navbar({ onMenuClick }: NavbarProps) {
  const pathname = usePathname();
  const { notifications, markNotificationRead, setSearchQuery } = useHMSStore();
  const [notifAnchor, setNotifAnchor] = useState<null | HTMLElement>(null);
  const [profileAnchor, setProfileAnchor] = useState<null | HTMLElement>(null);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const pathSegments = pathname.split('/').filter(Boolean);
  const breadcrumbs = pathSegments.map((seg, i) => ({
    label: pathLabels[seg] || seg.toUpperCase(),
    href: '/' + pathSegments.slice(0, i + 1).join('/'),
  }));

  return (
    <AppBar
      position="sticky"
      color="default"
      sx={{
        width: { lg: `calc(100% - ${DRAWER_WIDTH}px)` },
        ml: { lg: `${DRAWER_WIDTH}px` },
        bgcolor: COLORS.surface,
      }}
    >
      <Toolbar sx={{ gap: 2, minHeight: { xs: 56, sm: 64 } }}>
        <IconButton edge="start" onClick={onMenuClick} sx={{ display: { lg: 'none' } }}>
          <MenuIcon size={22} />
        </IconButton>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', flex: 1, gap: 3 }}>
          {breadcrumbs.length > 0 && (
            <Breadcrumbs separator={<ChevronRight size={14} color={COLORS.textSecondary} />}>
              <Link component={NextLink} href="/" underline="hover" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.8125rem' }}>
                <Home size={14} />
              </Link>
              {breadcrumbs.map((item, i) =>
                i < breadcrumbs.length - 1 ? (
                  <Link key={item.href} component={NextLink} href={item.href} underline="hover" color="text.secondary" sx={{ fontSize: '0.8125rem' }}>
                    {item.label}
                  </Link>
                ) : (
                  <Typography key={item.href} sx={{ fontSize: '0.8125rem', fontWeight: 500 }}>{item.label}</Typography>
                )
              )}
            </Breadcrumbs>
          )}
        </Box>

        <Box
          sx={{
            display: 'flex', alignItems: 'center', gap: 1, px: 1.5, py: 0.5,
            border: `1px solid ${COLORS.border}`, borderRadius: 2, bgcolor: COLORS.background,
            width: { xs: 160, sm: 240 },
          }}
        >
          <Search size={16} color={COLORS.textSecondary} />
          <InputBase
            placeholder="Search..."
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ fontSize: '0.8125rem', flex: 1 }}
          />
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' }, whiteSpace: 'nowrap' }}>
          {dayjs().format('ddd, DD MMM YYYY')}
        </Typography>

        <IconButton onClick={(e) => setNotifAnchor(e.currentTarget)}>
          <Badge badgeContent={unreadCount} color="error">
            <Bell size={20} />
          </Badge>
        </IconButton>
        <Menu anchorEl={notifAnchor} open={Boolean(notifAnchor)} onClose={() => setNotifAnchor(null)} PaperProps={{ sx: { width: 320, maxHeight: 400 } }}>
          <Typography variant="subtitle2" sx={{ px: 2, py: 1.5, fontWeight: 600 }}>Notifications</Typography>
          <Divider />
          {notifications.map((n) => (
            <MenuItem key={n.id} onClick={() => { markNotificationRead(n.id); setNotifAnchor(null); }} sx={{ whiteSpace: 'normal', py: 1.5, bgcolor: n.read ? 'transparent' : `${COLORS.primary}08` }}>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: n.read ? 400 : 600 }}>{n.title}</Typography>
                <Typography variant="caption" color="text.secondary">{n.message}</Typography>
                <Typography variant="caption" color="text.secondary" display="block">{n.time}</Typography>
              </Box>
            </MenuItem>
          ))}
        </Menu>

        <IconButton onClick={(e) => setProfileAnchor(e.currentTarget)}>
          <Avatar sx={{ width: 36, height: 36, bgcolor: COLORS.primary, fontSize: '0.875rem' }}>AD</Avatar>
        </IconButton>
        <Menu anchorEl={profileAnchor} open={Boolean(profileAnchor)} onClose={() => setProfileAnchor(null)}>
          <Box sx={{ px: 2, py: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Dr. Adarsh Kumar</Typography>
            <Typography variant="caption" color="text.secondary">Hospital Administrator</Typography>
          </Box>
          <Divider />
          <MenuItem component={NextLink} href="/settings" onClick={() => setProfileAnchor(null)}>Settings</MenuItem>
          <MenuItem onClick={() => setProfileAnchor(null)}>Logout</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
