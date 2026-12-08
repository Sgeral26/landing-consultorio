import React, { useState } from 'react'
import styles from './Opiniones.module.css'
import { resenas } from './resenas'

const Opiniones: React.FC = () => {
  const opinions = resenas.map((r) => ({
    quote: <>“{r.texto}”</>,
    author: r.autor,
    enlace: r.enlace,
  }))
  const [current, setCurrent] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const [animating, setAnimating] = useState(false)

  const navigate = (dir: number) => {
    if (animating) return
    const next = (current + dir + opinions.length) % opinions.length
    setPrev(current)
    setCurrent(next)
    setAnimating(true)
    setTimeout(() => {
      setPrev(null)
      setAnimating(false)
    }, 1800)
  }

  if (opinions.length === 0) return null

  return (
    <section className={styles.opiniones} id="opiniones">
      <div className={styles.inner}>
        <div className={styles.laOpininDeContainer}>
          <span>La opinión de </span>
          <b>nuestros pacientes</b>
        </div>
        <div className={styles.cardOpinion}>
          <div className={styles.tituloOpinion}>
            <b className={styles.laMejorManera}>
              La mejor manera de contar lo que hacemos, es a través de quienes
              confían en nosotros.
            </b>
          </div>
          <div className={styles.fraseWrapper}>
            {prev !== null && (
              <div className={`${styles.fraseOpinion} ${styles.fraseOut}`}>
                <div className={styles.quisqueRutrumAeneanContainer}>
                  {opinions[prev].quote}
                </div>
                <a className={styles.julinMollo} href={opinions[prev].enlace} target="_blank" rel="noopener noreferrer">{opinions[prev].author}</a>
              </div>
            )}
            <div
              className={`${styles.fraseOpinion} ${animating ? styles.fraseIn : ''}`}
            >
              <div className={styles.quisqueRutrumAeneanContainer}>
                {opinions[current].quote}
              </div>
              <a className={styles.julinMollo} href={opinions[current].enlace} target="_blank" rel="noopener noreferrer">{opinions[current].author} · Google</a>
            </div>
          </div>
        </div>
        <div className={styles.flechas}>
          <button
            className={styles.flechaBtn}
            onClick={() => navigate(-1)}
            aria-label="Opinión anterior"
          >
            <img src="/flecha-izq.svg" width="23.9" height="23.9" alt="" />
          </button>
          <button
            className={styles.flechaBtn}
            onClick={() => navigate(1)}
            aria-label="Opinión siguiente"
          >
            <img src="/flecha-der.svg" width="23.9" height="23.9" alt="" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Opiniones
