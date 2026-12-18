import {
  LayoutDashboard,
  Users,
  Building,
  Store,
  Package,
  Truck,
  Tags,
  ShoppingCart,
  Warehouse,
  BarChart2,
  Settings,
} from 'lucide-react';
import type { NavItem } from '../../components/layout/DashboardLayout';

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'User Management', to: '/admin/users', icon: Users },
  { label: 'Dealers', to: '/admin/dealers', icon: Building },
  { label: 'Retailers', to: '/admin/retailers', icon: Store },
  { label: 'Products', to: '/admin/products', icon: Package },
  { label: 'Suppliers', to: '/admin/suppliers', icon: Truck },
  { label: 'Price Lists', to: '/admin/price-lists', icon: Tags },
  { label: 'Orders', to: '/admin/orders', icon: ShoppingCart },
  { label: 'Inventory', to: '/admin/inventory', icon: Warehouse },
  { label: 'Reports', to: '/admin/reports', icon: BarChart2 },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];
