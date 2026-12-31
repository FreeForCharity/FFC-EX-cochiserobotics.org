import React from 'react'
import { siteConfig } from '@/lib/site.config'

// Public information about FIRST Robotics Competition Team 1726, the club this
// domain was registered for. Every fact here comes from a public source linked
// on the page (FIRST, The Blue Alliance, Buena High School). Update it when the
// club confirms or corrects anything.
export const clubLinks = [
  {
    label: 'Team 1726 on FIRST (official event results)',
    href: 'https://frc-events.firstinspires.org/2026/team/1726',
  },
  {
    label: 'Team 1726 on The Blue Alliance (history and sponsors)',
    href: 'https://www.thebluealliance.com/team/1726/history',
  },
  {
    label: 'Buena High School clubs page',
    href: 'https://svusd68.org/o/bhs/page/clubs',
  },
] as const

// Public coverage of the team. Titles are as published; dates are the month
// each article was posted (the 2009 article covers that year's "Lunacy" game).
export const clubNews = [
  {
    source: 'Sierra Vista Herald',
    date: 'March 2019',
    title: 'Buena NERDS to battle best in the world',
    href: 'https://www.myheraldreview.com/news/classroom/buena-nerds-to-battle-best-in-the-world/article_4de51e46-525d-11e9-9650-b36b1adb77c6.html',
  },
  {
    source: 'Sierra Vista Herald',
    date: 'March 2018',
    title: 'Buena robotics team takes on competition season',
    href: 'https://www.myheraldreview.com/news/classroom/buena-robotics-team-takes-on-competition-season/article_87c052c0-3314-11e8-85ec-67a32b320242.html',
  },
  {
    source: 'Sierra Vista Herald',
    date: '2009 season',
    title: "Prepared for lunacy: Buena's N.E.R.D.S. unveil new robot and gear up for competitions",
    href: 'https://www.myheraldreview.com/prepared-for-lunacy-buena-s-n-e-r-d-s-unveil-new-robot-and-gear/article_f831bf9b-c8fa-54c7-a189-e6fe2c3000fa.html',
  },
  {
    source: 'FIRST',
    date: '2017',
    title: 'Excellence in Engineering Award at the Arizona West Regional',
    href: 'https://frc-events.firstinspires.org/2017/AZPX/awards',
  },
] as const

export const school = {
  name: 'Buena High School',
  district: 'Sierra Vista Unified School District',
  street: '5225 E Buena School Blvd',
  cityStateZip: 'Sierra Vista, AZ 85635',
  phoneDisplay: '(520) 515-2800',
  phoneTel: '+15205152800',
} as const

const externalLinkProps = { target: '_blank', rel: 'noopener noreferrer' } as const

const ClubInfo = () => {
  return (
    <section id="club" aria-labelledby="club-heading" className="py-[50px]">
      <div className="w-[90%] max-w-[900px] mx-auto">
        <h2
          id="club-heading"
          className="font-[400] text-[40px] lg:text-[48px] tracking-[0] text-center mx-auto mb-[30px]"
        >
          Team 1726, the N.E.R.D.S.
        </h2>

        <p className="text-[18px] mb-4">
          FIRST Robotics Competition Team 1726, the Nifty Engineering Robotics Design Squad
          (N.E.R.D.S.), is the robotics club at Buena High School in Sierra Vista, Arizona. The team
          has competed in the FIRST Robotics Competition since its rookie year in 2006, and The Blue
          Alliance lists Cochise Robotics Association among its sponsors.
        </p>
        <p className="text-[18px] mb-8">
          Students on the team design, build and program a competition robot each season. In 2026
          the team competed at the Las Vegas Regional, held April 8 to 11.
        </p>

        <h3 className="text-[28px] mb-4">How to reach the club</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] mb-8">
          <div>
            <h4 className="text-[20px] font-semibold mb-2">Through the school</h4>
            <address className="not-italic text-[18px]">
              {school.name}
              <br />
              {school.district}
              <br />
              {school.street}
              <br />
              {school.cityStateZip}
              <br />
              Main office:{' '}
              <a className="underline" href={`tel:${school.phoneTel}`}>
                {school.phoneDisplay}
              </a>
            </address>
          </div>
          <div>
            <h4 className="text-[20px] font-semibold mb-2">On Facebook</h4>
            <p className="text-[18px]">
              Buena High School points visitors to the team&apos;s &ldquo;1726 NERDS&rdquo; Facebook
              page for news and updates.
            </p>
          </div>
        </div>

        <h3 className="text-[28px] mb-4">Team profiles</h3>
        <ul className="list-disc pl-6 text-[18px] mb-8">
          {clubLinks.map((link) => (
            <li key={link.href} className="mb-2">
              <a className="underline" href={link.href} {...externalLinkProps}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <h3 className="text-[28px] mb-4">In the news</h3>
        <ul className="list-disc pl-6 text-[18px] mb-8">
          {clubNews.map((item) => (
            <li key={item.href} className="mb-2">
              <a className="underline" href={item.href} {...externalLinkProps}>
                {item.title}
              </a>{' '}
              <span className="text-gray-600">
                ({item.source}, {item.date})
              </span>
            </li>
          ))}
        </ul>

        <p className="text-[16px] italic text-gray-600">
          {siteConfig.supportedBy.name} keeps this site for the team. Coaches and mentors who would
          like to update this page or use this domain for the club can reach{' '}
          <a className="underline" href={siteConfig.supportedBy.url} {...externalLinkProps}>
            {siteConfig.supportedBy.name}
          </a>
          .
        </p>
      </div>
    </section>
  )
}

export default ClubInfo
