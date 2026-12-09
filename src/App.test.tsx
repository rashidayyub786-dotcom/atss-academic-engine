import { render, screen } from '@testing-library/react'
import App from './App'

test('shows product name, official ATSS logo and navigation', async () => {
  render(<App />)
  expect(screen.getAllByRole('heading', { name: 'ATSS AI Academic Engine' }).length).toBeGreaterThan(0)
  expect(screen.getAllByAltText('Al-Tarbiyyah School System logo').length).toBeGreaterThan(0)
  expect(screen.getAllByRole('link', { name: /Teacher Diary/ }).length).toBeGreaterThan(0)
  expect(await screen.findByText('Getting started')).toBeInTheDocument()
})
