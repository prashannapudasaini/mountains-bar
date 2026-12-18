import PageBanner from '../components/PageBanner';
import { SectionHeading } from '../components/GoldStar';
import { HEAD_CHEF, TEAM_CHEFS } from '../data/siteData';
import ElegantButton from '../components/ElegantButton';
import RecentUpdatesSection from '../components/sections/RecentUpdatesSection';

export default function ChefsPage() {
  return (
    <>
      <PageBanner
        title="Our Chefs"
        image="/assets/intro-bg-2-1.jpg"
        breadcrumbs={[{ label: 'Our Chefs' }]}
      />

      {/* Head Chef Spotlight */}
      <section className="py-20 md:py-28 bg-[#1C1B19]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="arched-frame bg-[#141312] shadow-2xl">
              <img
                src={HEAD_CHEF.mainImage}
                alt={HEAD_CHEF.name}
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Rotating Experience Seal */}
            <div className="hidden sm:flex absolute -bottom-8 -right-6 w-36 h-36 rounded-full bg-[#141312] border border-[#DBA543] items-center justify-center shadow-2xl">
              <svg
                viewBox="0 0 500 500"
                className="absolute inset-[5%] w-[90%] h-[90%] animate-rotate-text"
              >
                <path
                  id="chefSealPath"
                  d="M 250, 250 m -200, 0 a 200,200 0 1,1 400,0 a 200,200 0 1,1 -400,0"
                  fill="none"
                />
                <text
                  fill="#DBA543"
                  fontSize="40"
                  fontWeight="600"
                  letterSpacing="8"
                  className="uppercase"
                >
                  <textPath href="#chefSealPath" startOffset="0%">
                    Mountain . 25+ years of experience .
                  </textPath>
                </text>
              </svg>
              <img
                src={HEAD_CHEF.badgeImage}
                alt=""
                className="w-11 h-11 object-contain invert brightness-200"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="meet the chef"
              title={HEAD_CHEF.headline}
              align="left"
              titleClassName="!text-3xl sm:!text-4xl lg:!text-[42px]"
            />

            <div className="flex items-center gap-4 pt-2">
              <img
                src={HEAD_CHEF.portraitImage}
                alt={HEAD_CHEF.name}
                className="w-16 h-16 rounded-full object-cover border border-[#DBA543]"
              />
              <div>
                <h4 className="font-serif text-2xl text-white">{HEAD_CHEF.name}</h4>
                <p className="text-xs uppercase tracking-[0.2em] text-[#DBA543] font-bold">
                  {HEAD_CHEF.role}
                </p>
              </div>
            </div>

            <p className="text-white/75 leading-relaxed">{HEAD_CHEF.bio}</p>

            <div className="pt-2">
              <ElegantButton to="/reservation-mf">Reserve a Table</ElegantButton>
            </div>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-[#141312]/60 border-y border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeading
            eyebrow="our team"
            title="Meet Our Team"
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {TEAM_CHEFS.map((chef) => (
              <div
                key={chef.id}
                className="group border border-white/15 bg-[#1C1B19] overflow-hidden text-center"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <h3 className="font-serif text-2xl text-white mb-1">{chef.name}</h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#DBA543] font-bold mb-3">
                    {chef.role}
                  </p>
                  <p className="text-sm text-white/70 leading-relaxed">{chef.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RecentUpdatesSection />
    </>
  );
}
