import React, { useState, useEffect } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { Fragment } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0)
  const [isAlertOpen, setIsAlertOpen] = useState(false)
  const [alertMessage, setAlertMessage] = useState('')
  const [alertType, setAlertType] = useState('info')

  // Validar que el contador no sea negativo
  useEffect(() => {
    if (count < 0) {
      showAlert('El contador no puede ser negativo. Se reiniciará a 0.', 'error')
      setCount(0)
    }
  }, [count])

  const showAlert = (message, type = 'info') => {
    setAlertMessage(message)
    setAlertType(type)
    setIsAlertOpen(true)
  }

  const closeAlert = () => {
    setIsAlertOpen(false)
  }

  const increment = () => {
    setCount(prevCount => prevCount + 1)
  }

  const decrement = () => {
    if (count === 0) {
      showAlert('El contador ya está en 0. No puede ser negativo.', 'warning')
      return
    }
    setCount(prevCount => prevCount - 1)
  }

  const reset = () => {
    if (count === 0) {
      showAlert('El contador ya está en 0.', 'info')
      return
    }
    setCount(0)
    showAlert('Contador reiniciado a 0.', 'info')
  }

  const getAlertStyles = () => {
    switch (alertType) {
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800'
      default:
        return 'bg-blue-50 border-blue-200 text-blue-800'
    }
  }

  const getAlertIcon = () => {
    switch (alertType) {
      case 'error':
        return '❌'
      case 'warning':
        return '⚠️'
      default:
        return 'ℹ️'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Contador de Clicks
          </h1>
          <p className="text-gray-600">
            Herramienta para Daniel - Analista de Datos
          </p>
        </div>

        {/* Counter Display */}
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-8 shadow-lg">
            <span className="text-6xl font-bold text-white">
              {count}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Eventos registrados
          </p>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={increment}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md"
          >
            + Incrementar
          </button>
          <button
            onClick={decrement}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md"
          >
            - Decrementar
          </button>
        </div>

        {/* Reset Button */}
        <button
          onClick={reset}
          className="w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md mb-2"
        >
          🔄 Reiniciar
        </button>

        {/* Stats */}
        <div className="bg-gray-50 rounded-xl p-4 mt-6">
          <h3 className="font-semibold text-gray-700 mb-2">Estadísticas:</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="text-center bg-white rounded-lg p-2">
              <div className="text-gray-500">Actual</div>
              <div className="font-bold text-blue-600">{count}</div>
            </div>
            <div className="text-center bg-white rounded-lg p-2">
              <div className="text-gray-500">Estado</div>
              <div className={`font-bold ${
                count === 0 ? 'text-gray-600' : 
                count > 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {count === 0 ? 'En cero' : count > 0 ? 'Positivo' : 'Negativo'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Alert Dialog */}
      <Transition appear show={isAlertOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={closeAlert}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className={`w-full max-w-md transform overflow-hidden rounded-2xl border-2 p-6 text-left align-middle shadow-xl transition-all ${getAlertStyles()}`}>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 text-2xl">
                      {getAlertIcon()}
                    </div>
                    <div className="ml-4">
                      <Dialog.Title
                        as="h3"
                        className="text-lg font-medium leading-6"
                      >
                        {alertType === 'error' ? 'Error' : 
                         alertType === 'warning' ? 'Advertencia' : 'Información'}
                      </Dialog.Title>
                      <div className="mt-2">
                        <p className="text-sm">
                          {alertMessage}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 transition-colors duration-200"
                      onClick={closeAlert}
                    >
                      Entendido
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  )
}

export default Counter