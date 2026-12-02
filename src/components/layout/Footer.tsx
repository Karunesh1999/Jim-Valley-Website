import React from 'react';
import { Link } from 'react-router-dom';
import { Guitar, Mail, ExternalLink } from 'lucide-react';
import { STREAMING_PLATFORMS } from '@/data/navigation';
import { NewsletterForm } from '@/components/common/NewsletterForm';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#235F68] bg-[#25201C] text-[#F4EFDF]">
      <div className="w-full px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Newsletter */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#174B55] text-[#D5AD62]">
                <Guitar className="h-5 w-5" />
              </span>
              <div>
                <p className="font-serif text-lg font-bold tracking-wide text-[#FCFAF3]">
                  Jim Valley
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#D5AD62]">
                  Folk-Rock &amp; Rainbow Planet
                </p>
              </div>
            </div>
            <p className="text-sm text-[#DCD3BE] leading-relaxed">
              American folk-rock singer-songwriter, Northwest Rock &amp; Roll icon, and founder of
              Rainbow Planet children’s music &amp; educational workshops.
            </p>
            <NewsletterForm variant="dark" />
          </div>

          {/* Main Website */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-widest text-[#D5AD62] mb-4">
              Jim Valley
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DCD3BE]">
              <li><Link to="/" className="hover:text-[#FCFAF3] transition-colors">Home</Link></li>
              <li><Link to="/bio" className="hover:text-[#FCFAF3] transition-colors">Biography</Link></li>
              <li><Link to="/journey" className="hover:text-[#FCFAF3] transition-colors">Jim Valley’s Journey</Link></li>
              <li><Link to="/jvp" className="hover:text-[#FCFAF3] transition-colors">Jim Valley Project</Link></li>
              <li><Link to="/music" className="hover:text-[#FCFAF3] transition-colors">Music &amp; Discography</Link></li>
              <li><Link to="/shop" className="hover:text-[#FCFAF3] transition-colors">Music Shop</Link></li>
              <li><Link to="/schedule" className="hover:text-[#FCFAF3] transition-colors">Schedule / Booking</Link></li>
              <li><Link to="/contact" className="hover:text-[#FCFAF3] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Rainbow Planet */}
          <div>
            <h3 className="font-serif text-sm font-semibold uppercase tracking-widest text-[#D5AD62] mb-4">
              Rainbow Planet
            </h3>
            <ul className="space-y-2.5 text-sm text-[#DCD3BE]">
              <li><Link to="/rainbow-planet" className="hover:text-[#FCFAF3] transition-colors">Rainbow Planet Overview</Link></li>
              <li><Link to="/rainbow-planet/school-assemblies" className="hover:text-[#FCFAF3] transition-colors">School Assemblies</Link></li>
              <li><Link to="/rainbow-planet/school-workshops" className="hover:text-[#FCFAF3] transition-colors">School Workshops</Link></li>
              <li><Link to="/rainbow-planet/teachers" className="hover:text-[#FCFAF3] transition-colors">Teachers Resource Hub</Link></li>
              <li><Link to="/rainbow-planet/kids" className="hover:text-[#FCFAF3] transition-colors">Kids Activity Hub</Link></li>
              <li><Link to="/rainbow-planet/jims-garden" className="hover:text-[#FCFAF3] transition-colors">Jim’s Garden</Link></li>
              <li><Link to="/rainbow-planet/store" className="hover:text-[#FCFAF3] transition-colors">Rainbow Planet Store</Link></li>
              <li><Link to="/rainbow-planet/contact" className="hover:text-[#FCFAF3] transition-colors">Rainbow Planet Contact</Link></li>
            </ul>
          </div>

          {/* Streaming & Contact */}
          <div className="space-y-4">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-widest text-[#D5AD62]">
              Listen &amp; Connect
            </h3>
            <ul className="space-y-2 text-sm text-[#DCD3BE]">
              <li>
                <a href={STREAMING_PLATFORMS.spotify} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#FCFAF3]">
                  <span>Spotify</span> <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a href={STREAMING_PLATFORMS.appleMusic} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#FCFAF3]">
                  <span>Apple Music</span> <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a href={STREAMING_PLATFORMS.amazonMusic} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#FCFAF3]">
                  <span>Amazon Music</span> <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a href={STREAMING_PLATFORMS.tidal} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#FCFAF3]">
                  <span>Tidal</span> <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a href={STREAMING_PLATFORMS.youtubeChannel} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#FCFAF3]">
                  <span>YouTube Channel</span> <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>

            <div className="pt-2 border-t border-[#746E63]/30 text-xs text-[#DCD3BE] space-y-1">
              <p className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#D5AD62]" />
                <a href="mailto:JimValley@Comcast.net" className="hover:underline">
                  JimValley@Comcast.net
                </a>
              </p>
              <p className="text-[#746E63]">
                Rainbow Planet: rainbowplanet@comcast.net
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#746E63]/30 pt-6 text-xs text-[#DCD3BE]/80">
          <p>&copy; {new Date().getFullYear()} Jim Valley &amp; Rainbow Planet. All rights reserved.</p>
          <p>Content &amp; archival imagery preserved from jimvalley.com &amp; rainbowplanet.com.</p>
        </div>
      </div>
    </footer>
  );
};
