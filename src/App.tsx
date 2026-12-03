import { RouterProvider } from 'react-router-dom'
import { router } from './app/router'
import { SyncProvider } from './app/providers/SyncProvider'

export default function App() {
  return (
    <SyncProvider>
      <RouterProvider router={router} />
    </SyncProvider>
  )
}
