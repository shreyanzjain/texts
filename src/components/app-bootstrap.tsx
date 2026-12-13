import { useCallback, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import App from '@/App'
import { AppBootLoader } from '@/components/app-boot-loader'
import { ThemeProvider } from '@/components/theme-provider'

export function AppBootstrap() {
  const [booting, setBooting] = useState(true)
  const finishBoot = useCallback(() => setBooting(false), [])

  return (
    <ThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
      {booting && <AppBootLoader onDone={finishBoot} />}
    </ThemeProvider>
  )
}
