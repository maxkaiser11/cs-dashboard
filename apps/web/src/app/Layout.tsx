import { Outlet } from 'react-router'
import { Header } from './Header'
import { useInventoryAccent } from '../features/theme/useInventoryAccent'

export function Layout() {
  useInventoryAccent()

  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}
