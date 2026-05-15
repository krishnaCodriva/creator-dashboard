import { forwardRef } from "react"

const Modal = forwardRef(({ children }, ref) => {
  return (
    <dialog
      ref={ref}
      className="p-6 rounded-xl shadow-xl w-[400px]"
    >
      {children}

      <div className="mt-4 flex justify-end">
        <button
          onClick={() => ref.current.close()}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Close
        </button>
      </div>
    </dialog>
  )
})

export default Modal