import { useEffect, useState } from 'react'

const MAP_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1091.1346313139468!2d83.57453523958138!3d27.24885039993268!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3996a78988069b51%3A0x90a440b1776cee13!2sRadha%20Photo%20Studio!5e1!3m2!1sen!2sin!4v1781002990688!5m2!1sen!2sin'

// Google's map keeps its first size, so reload it when the screen size changes.
export default function MapEmbed() {
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let timer
    let lastWidth = window.innerWidth
    const onResize = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (window.innerWidth !== lastWidth) {
          lastWidth = window.innerWidth
          setVersion((v) => v + 1)
        }
      }, 300)
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      clearTimeout(timer)
    }
  }, [])

  return <iframe key={version} src={MAP_URL} title="Our location" allowFullScreen />
}
