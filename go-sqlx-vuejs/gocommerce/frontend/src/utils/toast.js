import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import { useToast } from 'vue-toastification'

export const setupToast = (app) => {
  const options = {
    timeout: 3000,
    position: 'top-right',
    closeOnClick: true,
    pauseOnFocusLoss: true,
    pauseOnHover: true,
    draggable: true,
    draggablePercent: 0.6,
    showCloseButtonOnHover: false,
    hideProgressBar: false,
    closeButton: 'button',
    icon: true,
    rtl: false
  }

  app.use(Toast, options)
}

export const showSuccessToast = (message) => {
  const toast = useToast()
  toast.success(message)
}

export const showErrorToast = (message) => {
  const toast = useToast()
  toast.error(message)
}

export const showInfoToast = (message) => {
  const toast = useToast()
  toast.info(message)
}

export const showWarningToast = (message) => {
  const toast = useToast()
  toast.warning(message)
}
