import { createContext, useContext } from 'react'

export const RouterContext = createContext({
  route: '/',
  pathname: '/',
  navigate: () => {},
})

export function useRouter() {
  return useContext(RouterContext)
}
