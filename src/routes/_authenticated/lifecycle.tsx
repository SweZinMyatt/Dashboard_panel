import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/lifecycle')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authenticated/lifecycle"!</div>
}
