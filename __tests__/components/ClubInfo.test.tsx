import React from 'react'
import { render, screen } from '@testing-library/react'
import ClubInfo, { clubLinks, clubNews, school } from '../../src/components/home-page/ClubInfo'

describe('ClubInfo', () => {
  it('names the team and the school', () => {
    render(<ClubInfo />)
    expect(screen.getByRole('heading', { name: 'Team 1726, the N.E.R.D.S.' })).toBeInTheDocument()
    expect(screen.getAllByText(/Buena High School/).length).toBeGreaterThan(0)
  })

  it('links the school phone number', () => {
    render(<ClubInfo />)
    const phone = screen.getByRole('link', { name: school.phoneDisplay })
    expect(phone).toHaveAttribute('href', `tel:${school.phoneTel}`)
  })

  it('opens every external profile link safely over https', () => {
    render(<ClubInfo />)
    for (const link of clubLinks) {
      const anchor = screen.getByRole('link', { name: link.label })
      expect(anchor.getAttribute('href')).toMatch(/^https:\/\//)
      expect(anchor).toHaveAttribute('target', '_blank')
      expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('lists each news item as a safe external link', () => {
    render(<ClubInfo />)
    expect(screen.getByRole('heading', { name: 'In the news' })).toBeInTheDocument()
    for (const item of clubNews) {
      const anchor = screen.getByRole('link', { name: item.title })
      expect(anchor.getAttribute('href')).toMatch(/^https:\/\//)
      expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })
})
