import { useEffect } from "react"

function useTimeout(callback: () => void, delay: number) {
  useEffect(() => {
    const timeout = setTimeout(callback, delay)

    return () => clearTimeout(timeout)
  }, [callback, delay])
}

export default useTimeout
