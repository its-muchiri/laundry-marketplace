import Link from 'next/link';
import Image from 'next/image';
import { brand } from '@/lib/brand';

const columns = [
  {
    heading: 'Customer',
    links: [
      { label: 'Find Providers', href: '/providers' },
      { label: 'How It Works', href: '/how-it-works' },
      { label: 'Sign Up', href: '/signup' },
      { label: 'Log In', href: '/login' },
    ],
  },
  {
    heading: 'Provider',
    links: [
      { label: 'Become a Provider', href: '/provider/signup' },
      { label: 'Provider Dashboard', href: '/provider/dashboard' },
      { label: 'Terms', href: '/provider/terms' },
    ],
  },
  {
    heading: 'Rider',
    links: [
      { label: 'Join as Rider', href: '/rider/signup' },
      { label: 'Rider App', href: '/rider/app' },
      { label: 'Terms', href: '/rider/terms' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-background text-label py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-9 w-9 overflow-hidden rounded-md">
                <Image src={brand.logo} alt={`${brand.name} logo`} fill className="object-cover" />
              </div>
              <span className="text-xl font-bold tracking-tight text-label">{brand.name}</span>
            </div>
            <p className="text-label-secondary mb-4">{brand.tagline}.</p>
            <ul className="space-y-2 text-label-secondary">
              <li>
                <a
                  href={brand.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-label underline underline-offset-2"
                >
                  WhatsApp {brand.contact.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={brand.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-label underline underline-offset-2"
                >
                  @{brand.contact.instagram}
                </a>
              </li>
            </ul>
          </div>
          {columns.map((column) => (
            <div key={column.heading}>
              <h4 className="font-semibold mb-4 text-label">{column.heading}</h4>
              <ul className="space-y-2 text-label-secondary">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-label">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-separator mt-8 pt-8 text-center text-label-secondary">
          <p>{brand.copyright()}</p>
        </div>
      </div>
    </footer>
  );
}
