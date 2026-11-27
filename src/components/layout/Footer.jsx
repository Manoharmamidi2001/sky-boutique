import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import SocialLinks from "@/components/ui/SocialLinks";
import { classes } from "@/data/classes";
import { digitsOnly, PLACEHOLDER, siteData } from "@/data/siteData";
import Year from "./Year";

const linkClass =
  "inline-block py-1 text-ivory/75 transition-colors duration-300 hover:text-ivory";

export default function Footer() {
  const { phone, email, address } = siteData;
  return (
    <footer className="on-dark bg-forest text-ivory">
      <div className="container-site grid gap-14 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm text-ivory/75">
            A boutique studio for expert-led, small-group and one-to-one
            training. Move with intention, in good company.
          </p>
          <Button href="#contact" variant="outlineLight" className="mt-8">
            Send an Enquiry
          </Button>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="eyebrow mb-4 text-terracotta">Explore</h2>
          <ul>
            {siteData.nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h2 className="eyebrow mb-4 text-terracotta">Classes</h2>
          <ul>
            {classes.map((cls) => (
              <li key={cls.id}>
                <a href="#classes" className={linkClass}>
                  {cls.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="eyebrow mb-4 text-terracotta">Contact</h2>
          <ul className="space-y-1 text-ivory/75">
            <li>{address || PLACEHOLDER.address}</li>
            <li>
              {phone ? (
                <a href={`tel:${digitsOnly(phone)}`} className={linkClass}>
                  {phone}
                </a>
              ) : (
                PLACEHOLDER.phone
              )}
            </li>
            <li>
              {email ? (
                <a href={`mailto:${email}`} className={linkClass}>
                  {email}
                </a>
              ) : (
                PLACEHOLDER.email
              )}
            </li>
          </ul>
          <SocialLinks className="mt-6" />
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-ivory/65 sm:flex-row sm:justify-between">
          <p>
            &copy; <Year /> {siteData.studioName}. All rights reserved.
          </p>
          {siteData.showDraftNotices ? (
            <p>Sample imagery for design preview.</p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
