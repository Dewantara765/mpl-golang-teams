import { ToastContainer } from 'react-toastify'
import AppRoutes from './routes/index.tsx'



function App() {
  return (
    <div>
      <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                theme="light"
            />

      <AppRoutes />
    </div>  

  )
}

export default App
