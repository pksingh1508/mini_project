'use client'

import { buyBook } from "@/app/actions/orders"
import { useActionState } from "react"
import { Loader2 } from "lucide-react"

export default function BuyButton({ bookId, price }: { bookId: number, price: number }) {
  const [state, action, isPending] = useActionState(async (prevState: any, formData: FormData) => {
    // We ignore formData here because we are explicitly using the props
    // We could also put bookId/price in hidden inputs and use formData if desired, 
    // but this closure method works fine for simple buttons.
    const res = await buyBook(bookId, price)
    return res || { error: '' }
  }, { error: '' })

  return (
    <form action={action}>
      {state?.error && (
        <p className="text-red-500 text-sm mb-2">{state.error}</p>
      )}
      <button 
        type="submit" 
        disabled={isPending}
        className="flex-1 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
      >
        {isPending ? <Loader2 className="animate-spin" /> : 'Buy Now'}
      </button>
    </form>
  )
}
