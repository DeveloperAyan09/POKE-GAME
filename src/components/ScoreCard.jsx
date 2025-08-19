import React, { useContext, useEffect } from 'react'
import PokeContext from '../context/PokeContext'
import PokeBall from '../assets/ball.png'

const ScoreCard = () => {
  const { score, Life } = useContext(PokeContext)

  useEffect(() => {
    if (score >= 100) {
      window.alert("You are Winner!!")
      window.location.reload()
    } else if (Life <= 0) {
      window.alert("You are Losing")
      window.location.reload()
    }
  }, [score, Life])

  return (
    <div className="flex items-center justify-between border border-gray p-4 rounded-md m-4">
      <h2 className="font-semibold text-gray-600">Score: {score}</h2>
      <div className="flex space-x-2">
        {Array.from({ length: Life }).map((_, idx) => (
          <img key={idx} className="h-6" src={PokeBall} alt="Life" />
        ))}
      </div>
    </div>
  )
}

export default ScoreCard
 