import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay = 300) {
  const [debounceValue, setDebounce] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounce(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debounceValue
}

