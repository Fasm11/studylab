import { createRoot } from 'react-dom/client'
import App from './App'
import { LibraryProvider } from './engine/library'
import { StoreProvider } from './engine/store'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StoreProvider>
    <LibraryProvider>
      <App />
    </LibraryProvider>
  </StoreProvider>,
)
