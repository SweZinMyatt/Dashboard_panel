import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/logOut')({
  component: Logout,
})

function Logout() {
  return <div>Hello "/logOut"!</div>
}
