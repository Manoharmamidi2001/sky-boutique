import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import DraftNote from "@/components/ui/DraftNote";
import EnquiryForm from "@/components/ui/EnquiryForm";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialLinks from "@/components/ui/SocialLinks";
import { digitsOnly, PLACEHOLDER, siteData } from "@/data/siteData";

const linkClass =
  "underline decoration-clay/50 underline-offset-4 transition-colors hover:text-clay";

function Row({ icon: Icon, label, children }) {
  return (
    <div className="grid grid-cols-[2.25rem_1fr] gap-4 border-t border-line py-5">
      <Icon
        aria-hidden="true"
        size={20}
        strokeWidth={1.4}
        className="mt-1 text-clay"
      />
      <div>
        <dt className="eyebrow text-charcoal/60">{label}</dt>
        <dd className="mt-1 text-lg text-charcoal">{children}</dd>
      </div>
    </div>
  );
}

const placeholder = (text) => <span className="text-charcoal/60">{text}</span>;

function AddressValue({ address, mapsUrl }) {
  if (!address) return placeholder(PLACEHOLDER.address);
  if (!mapsUrl) return address;
  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {address}
    </a>
  );
}

export default function Contact() {
  const { address, phone, whatsapp, email, hours, mapEmbedUrl, mapsUrl } =
    siteData;

  return (
    <section id="contact" className="section-pad">
      <div className="container-site">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Contact & Location"
            lines={["Come and", "say hello."]}
            description="Ask a question, plan your first visit or reserve a class."
          />
          <DraftNote className="max-w-xs">
            Contact details to be added by the studio.
          </DraftNote>
        </div>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <dl>
                <Row icon={MapPin} label="Studio">
                  <AddressValue address={address} mapsUrl={mapsUrl} />
                </Row>
                <Row icon={Phone} label="Phone">
                  {phone ? (
                    <a href={`tel:${digitsOnly(phone)}`} className={linkClass}>
                      {phone}
                    </a>
                  ) : (
                    placeholder(PLACEHOLDER.phone)
                  )}
                </Row>
                <Row icon={MessageCircle} label="WhatsApp">
                  {whatsapp ? (
                    <a
                      href={`https://wa.me/${digitsOnly(whatsapp)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {whatsapp}
                    </a>
                  ) : (
                    placeholder(PLACEHOLDER.whatsapp)
                  )}
                </Row>
                <Row icon={Mail} label="Email">
                  {email ? (
                    <a href={`mailto:${email}`} className={linkClass}>
                      {email}
                    </a>
                  ) : (
                    placeholder(PLACEHOLDER.email)
                  )}
                </Row>
                <Row icon={Clock} label="Opening hours">
                  <ul className="space-y-1 text-base">
                    {hours.map((slot) => (
                      <li
                        key={slot.days}
                        className="flex justify-between gap-6"
                      >
                        <span>{slot.days}</span>
                        <span className={slot.hours ? "" : "text-charcoal/60"}>
                          {slot.hours || PLACEHOLDER.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Row>
              </dl>
              <div className="border-t border-line pt-6">
                <p className="eyebrow mb-4 text-charcoal/60">Follow along</p>
                <SocialLinks className="text-forest" />
              </div>
            </Reveal>

            <Reveal delay={0.15} className="mt-10">
              {mapEmbedUrl ? (
                <iframe
                  title={`Map showing the location of ${siteData.studioName}`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[4/3] w-full border border-line"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center border border-dashed border-forest/30 bg-sand/40 p-6 text-center">
                  <MapPin
                    aria-hidden="true"
                    size={28}
                    strokeWidth={1.2}
                    className="text-clay"
                  />
                  <p className="mt-3 text-charcoal/70">
                    Google Map appears here once the studio address is
                    confirmed.
                  </p>
                </div>
              )}
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="border border-line bg-white p-6 sm:p-10 lg:p-12">
              <h3 className="text-h3 text-forest">Send an enquiry</h3>
              <p className="mb-8 mt-2 text-charcoal/70">
                Fields marked * are required.
              </p>
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
