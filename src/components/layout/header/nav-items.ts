export const navItems: NavItem[] = [
  {
    type: 'link',
    href: '/',
    label: 'Home',
  },
  // {
  //   type: 'link',
  //   label: 'Workspace',
  //   href: '/overview',
  // },
  {
    type: 'link',
    label: 'Pricing',
    href: '/pricing',
  },
  {
    type: 'link',
    label: 'Contact',
    href: '/contact',
  },
  // {
  //   type: 'dropdown',
  //   label: 'Pages',
  //   items: [
  //     { href: '/signin', label: 'Sign In' },
  //     { href: '/signup', label: 'Sign Up' },
  //     { href: '/reset-password', label: 'Reset Password' },
  //     { href: '/not-found', label: '404 Error' },
  //   ],
  // },
];

type NavItem = { label: string } &
  (
    | {
        type: 'link';
        href: string;
      }
    | {
        type: 'dropdown';
        items: { href: string; label: string }[];
      }
  );
