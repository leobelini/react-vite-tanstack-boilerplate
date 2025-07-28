import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/components/ui/theme-provider'
import { Button } from '@/components/ui/button'

export default function ShadcnAddition() {
  const { setTheme, theme } = useTheme()

  return (
    <div className="fixed right-1/2 bottom-2">
      <Button
        variant="outline"
        size="icon"
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        {theme === 'light' && (
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        )}

        {theme === 'dark' && (
          <Moon className="h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
        )}
      </Button>
    </div>
  )
}
