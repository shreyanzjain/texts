import { useCallback, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import App from '@/App'
import { AppBootLoader } from '@/components/app-boot-loader'
import { ThemeProvider } from '@/components/theme-provider'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

export function AppBootstrap() {
  const [booting, setBooting] = useState(true)
  const finishBoot = useCallback(() => setBooting(false), [])

  return (
    <ThemeProvider>
      <BrowserRouter basename={basename}>
        <App />
      </BrowserRouter>
      {booting && <AppBootLoader onDone={finishBoot} />}
    </ThemeProvider>
  )
}
