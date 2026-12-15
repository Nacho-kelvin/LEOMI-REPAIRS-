import { createContext, lazy, Suspense, useCallback, useContext, useMemo, useState } from 'react'

const BookingModal = lazy(() => import('./BookingModal'))
const BookingContext = createContext({ openBooking: () => {} })

/** Call `openBooking({ service })` from anywhere to open the booking dialog. */
export const useBooking = () => useContext(BookingContext)

export default function BookingProvider({ children }) {
  const [state, setState] = useState({ open: false, service: '' })
  const openBooking = useCallback((options = {}) => setState({ open: true, service: options.service || '' }), [])
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), [])
  const value = useMemo(() => ({ openBooking }), [openBooking])
  return (
    <BookingContext.Provider value={value}>
      {children}
      {state.open && (
        <Suspense fallback={null}>
          <BookingModal service={state.service} onClose={close} />
        </Suspense>
      )}
    </BookingContext.Provider>
  )
}
