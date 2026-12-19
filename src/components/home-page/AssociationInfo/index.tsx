import React from 'react'
import { siteConfig } from '@/lib/site.config'

// The association this domain belongs to, and the Cochise County robotics
// teams that public FIRST and The Blue Alliance records connect it to. Every
// fact here comes from a public source linked on the page. Update it when the
// association confirms or corrects anything.
export const countyTeams = [
  {
    name: 'Team 1726, the N.E.R.D.S.',
    school: 'Buena High School, Sierra Vista',
    detail:
      'Competing since 2006. FIRST lists Cochise Robotics Association as the first of its 2024 sponsors.',
    label: 'Team 1726 on FIRST (2024 season and sponsors)',
    href: 'https://frc-events.firstinspires.org/2024/team/1726',
  },
  {
    name: 'Team 6127, the BHS Pumatrons',
    school: 'Bisbee High School, Bisbee',
    detail:
      'Competing since 2016. FIRST lists Cochise Robotics Association among its 2023 sponsors.',
    label: 'Team 6127 on FIRST (2023 season and sponsors)',
    href: 'https://frc-events.firstinspires.org/2023/team/6127',
  },
  {
    name: 'Team 5075',
    school: 'Tombstone High School, Tombstone',
    detail:
      'Rookie team in 2014. The Blue Alliance lists "Cochise Robotics Foundations" in its 2014 sponsor line.',
    label: 'Team 5075 on The Blue Alliance (2014 season)',
    href: 'https://thebluealliance.com/team/5075/2014',
  },
] as const

// Public coverage of robotics in Cochise County beyond Team 1726 (whose own
// coverage is listed in its section below). Titles are as published.
export const countyNews = [
  {
    source: 'K101',
    date: 'January 30, 2025',
    title: 'Bisbee High School Robotics Club Takes on the World!',
    href: 'https://k101sv.com/bisbee-high-school-robotics-club-takes-on-the-world/',
  },
  {
    source: 'U.S. Army, Fort Huachuca',
    date: 'January 6, 2012',
    title: 'Lego® robots invade local middle school during competition',
    href: 'https://www.army.mil/article-amp/70174/legor_robots_invade_local_middle_school_during_competition',
  },
] as const

const externalLinkProps = { target: '_blank', rel: 'noopener noreferrer' } as const

const AssociationInfo = () => {
  return (
    <section id="association" aria-labelledby="association-heading" className="py-[50px]">
      <div className="w-[90%] max-w-[900px] mx-auto">
        <h2
          id="association-heading"
          className="font-[400] text-[40px] lg:text-[48px] tracking-[0] text-center mx-auto mb-[30px]"
        >
          {siteConfig.name}
        </h2>

        <p className="text-[18px] mb-4">
          {siteConfig.name} is a nonprofit organization in Hereford, Arizona. Public FIRST Robotics
          Competition records list it as a sponsor of high school robotics teams in Cochise County.
        </p>
        <p className="text-[18px] mb-8">
          This page brings together what is publicly known about those teams. The association has
          not published its own description yet, so this page will change when it does.
        </p>
        <aside
          aria-labelledby="tax-status-heading"
          className="border-l-4 border-[#2EA3F2] bg-gray-50 p-4 text-[18px] mb-8"
        >
          <h3 id="tax-status-heading" className="text-[22px] font-[600] mb-2">
            Tax-exempt status needs to be re-established
          </h3>
          <p>
            {siteConfig.name}&apos;s federal 501(c)(3) tax-exempt status is not current. If you are
            involved with the association, contact{' '}
            <a className="underline" href={siteConfig.supportedBy.url}>
              {siteConfig.supportedBy.name}
            </a>{' '}
            for help re-establishing it.
          </p>
        </aside>

        <h3 className="text-[28px] mb-4">Robotics teams in Cochise County</h3>
        <ul className="list-disc pl-6 text-[18px] mb-8">
          {countyTeams.map((team) => (
            <li key={team.href} className="mb-3">
              <strong>{team.name}</strong>, {team.school}. {team.detail}{' '}
              <a className="underline" href={team.href} {...externalLinkProps}>
                {team.label}
              </a>
            </li>
          ))}
        </ul>

        <h3 className="text-[28px] mb-4">Cochise County robotics in the news</h3>
        <ul className="list-disc pl-6 text-[18px]">
          {countyNews.map((item) => (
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
      </div>
    </section>
  )
}

export default AssociationInfo
