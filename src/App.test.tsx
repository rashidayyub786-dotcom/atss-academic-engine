import { render, screen } from '@testing-library/react'
import App from './App'

test('shows product name, official ATSS logo and navigation', async () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: 'ATSS AI Academic Engine' })).toBeInTheDocument()
  expect(screen.getByAltText('Al-Tarbiyyah School System logo')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Teacher Diary' })).toBeInTheDocument()
  expect(await screen.findByText('Getting started')).toBeInTheDocument()
})
