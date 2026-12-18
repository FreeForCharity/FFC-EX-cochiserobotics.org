import React from 'react'
import { render, screen } from '@testing-library/react'
import AssociationInfo, {
  countyNews,
  countyTeams,
} from '../../src/components/home-page/AssociationInfo'
import { siteConfig } from '../../src/lib/site.config'

describe('AssociationInfo', () => {
  it('leads with the association name', () => {
    render(<AssociationInfo />)
    expect(screen.getByRole('heading', { name: siteConfig.name })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Robotics teams in Cochise County' })
    ).toBeInTheDocument()
  })

  it('links every county team safely over https', () => {
    render(<AssociationInfo />)
    for (const team of countyTeams) {
      const anchor = screen.getByRole('link', { name: team.label })
      expect(anchor.getAttribute('href')).toMatch(/^https:\/\//)
      expect(anchor).toHaveAttribute('target', '_blank')
      expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('lists each news item as a safe external link', () => {
    render(<AssociationInfo />)
    for (const item of countyNews) {
      const anchor = screen.getByRole('link', { name: item.title })
      expect(anchor.getAttribute('href')).toMatch(/^https:\/\//)
      expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })
})
