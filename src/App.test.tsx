import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'
import { db } from './lib/db'

beforeEach(async () => { localStorage.clear(); await db.users.clear() })

test('first run shows the official logo and asks to create the principal account, then opens the app', async () => {
  render(<App />)
  expect(await screen.findByText('Create the principal account')).toBeInTheDocument()
  expect(screen.getAllByAltText('Al-Tarbiyyah School System logo').length).toBeGreaterThan(0)
  const type = (label: string, v: string) => fireEvent.change(screen.getByLabelText(label), { target: { value: v } })
  type('Your name', 'Rashid'); type('Username', 'principal'); type('Password', 'secret123'); type('Password again', 'secret123')
  fireEvent.click(screen.getByRole('button', { name: /Create account/ }))
  expect((await screen.findAllByRole('heading', { name: 'ATSS AI Academic Engine' })).length).toBeGreaterThan(0)
  expect((await screen.findAllByRole('link', { name: /Teacher Diary/ }, { timeout: 8000 })).length).toBeGreaterThan(0)
  expect(screen.getAllByRole('link', { name: /Users & Roles/ }).length).toBeGreaterThan(0)
}, 20000)
