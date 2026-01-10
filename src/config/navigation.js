import {
    LayoutDashboard,
    Map,
    Receipt,
    CreditCard,
    Wrench,
    MessageSquare,
    FileText,
    Settings,
    Video,
    ClipboardList,
    Fuel,
    Users,
    Box,
    Truck
} from 'lucide-react';

export const USER_ROLES = {
    DRIVER: 'driver',
    PAYROLL: 'payroll',
    SHOP: 'shop',
    CUSTOMS: 'customs',
    DISPATCH: 'dispatch',
    SHIPPER: 'shipper',
    FINANCE: 'finance',
    CARRIER: 'carrier',
    ADMIN: 'admin',
};

// Define menu items
export const MENU_ITEMS = [
    {
        name: 'Dashboard',
        href: '/',
        icon: LayoutDashboard,
        roles: Object.values(USER_ROLES) // All roles
    },
    {
        name: 'Previous Trips',
        href: '/trips',
        icon: Map,
        roles: [USER_ROLES.DRIVER, USER_ROLES.PAYROLL, USER_ROLES.DISPATCH, USER_ROLES.CARRIER, USER_ROLES.ADMIN]
    },
    {
        name: 'Cheques',
        href: '/cheques',
        icon: CreditCard,
        roles: [USER_ROLES.DRIVER, USER_ROLES.PAYROLL, USER_ROLES.FINANCE, USER_ROLES.ADMIN]
    },
    {
        name: 'Expenses',
        href: '/expenses',
        icon: Receipt,
        roles: [USER_ROLES.DRIVER, USER_ROLES.PAYROLL, USER_ROLES.FINANCE, USER_ROLES.ADMIN]
    },
    {
        name: 'Payroll',
        href: '/payroll',
        icon: FileText,
        roles: [USER_ROLES.DRIVER, USER_ROLES.PAYROLL, USER_ROLES.ADMIN]
    },
    {
        name: 'Damage Report',
        href: '/damage-report',
        icon: Wrench,
        roles: [USER_ROLES.DRIVER, USER_ROLES.PAYROLL, USER_ROLES.SHOP, USER_ROLES.ADMIN]
    },
    {
        name: 'Maintenance',
        href: '/maintenance',
        icon: Wrench,
        roles: [USER_ROLES.DRIVER, USER_ROLES.PAYROLL, USER_ROLES.SHOP, USER_ROLES.ADMIN]
    },
    {
        name: 'Gas Stations',
        href: '/gas-stations',
        icon: Fuel,
        roles: [USER_ROLES.DRIVER]
    },
    {
        name: 'Tasks',
        href: '/tasks',
        icon: ClipboardList,
        roles: [USER_ROLES.DRIVER, USER_ROLES.PAYROLL, USER_ROLES.DISPATCH, USER_ROLES.ADMIN]
    },
    {
        name: 'Messages',
        href: '/messages',
        icon: MessageSquare,
        roles: [USER_ROLES.DRIVER, USER_ROLES.DISPATCH, USER_ROLES.CARRIER, USER_ROLES.ADMIN]
    },
    {
        name: 'Documents',
        href: '/documents',
        icon: FileText,
        roles: [USER_ROLES.DRIVER, USER_ROLES.CUSTOMS, USER_ROLES.CARRIER, USER_ROLES.ADMIN]
    },
    {
        name: 'Videos',
        href: '/videos',
        icon: Video,
        roles: [USER_ROLES.DRIVER]
    },
    {
        name: 'Manage Trucks',
        href: '/manage-trucks',
        icon: Truck,
        roles: [USER_ROLES.ADMIN, USER_ROLES.CARRIER]
    },
    {
        name: 'Manage Shipments',
        href: '/manage-shipments',
        icon: Box,
        roles: [USER_ROLES.ADMIN, USER_ROLES.SHIPPER, USER_ROLES.CUSTOMS, USER_ROLES.DISPATCH]
    },
    {
        name: 'Manage Drivers',
        href: '/manage-drivers',
        icon: Users,
        roles: [USER_ROLES.ADMIN, USER_ROLES.CARRIER, USER_ROLES.CUSTOMS, USER_ROLES.DISPATCH]
    },
    {
        name: 'Settings',
        href: '/settings',
        icon: Settings,
        roles: Object.values(USER_ROLES)
    },
];
