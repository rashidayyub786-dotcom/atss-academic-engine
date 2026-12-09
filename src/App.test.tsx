import { render, screen } from '@testing-library/react'
import App from './App'

test('shows product name and the official ATSS logo', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: 'ATSS AI Academic Engine' })).toBeInTheDocument()
  expect(screen.getByAltText('Al-Tarbiyyah School System logo')).toBeInTheDocument()
})
