import { AppRouter } from './router'
import { AnalysisProvider } from './context/AnalysisContext'
import { AuthProvider } from './context/AuthContext'

export default function App() {
  return (
    <AuthProvider>
      <AnalysisProvider>
        <AppRouter />
      </AnalysisProvider>
    </AuthProvider>
  )
}
