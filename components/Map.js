import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

const MapRenderer = dynamic(() => import('./MapRenderer'), { ssr: false })

export default function Map() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return <div className="bg-gray-200 dark:bg-gray-700 rounded h-96 animate-pulse" />

  return <MapRenderer />
}
