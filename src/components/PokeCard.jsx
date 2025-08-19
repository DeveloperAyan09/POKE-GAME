import React, { useContext, useState, useEffect } from 'react'
import PokeContext from '../context/PokeContext'
import confetti from 'canvas-confetti'

const fetchPokemon = async () => {
  const randomId = Math.floor(Math.random() * 151) + 1 // Gen 1 Pokémon
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
  const data = await response.json()
  return {
    name: data.name,
    imageURL: data.sprites.other['dream_world'].front_default
  }
}

const PokeCard = () => {
  const { Pokemon, dispatch, score } = useContext(PokeContext)
  const [answer, setAnswer] = useState("")
  const [isChecking, setIsChecking] = useState(false)

  const checkAnswer = (e) => {
    e.preventDefault()
    setIsChecking(true)

    setTimeout(() => {
      if (answer.toLowerCase() === Pokemon.name.toLowerCase()) {
        dispatch({ type: "INCREASE_SCORE" })
      } else {
        dispatch({ type: "DECREASE_LIFE" })
      }
      setAnswer("")
      fetchPokemon().then((data) => {
        dispatch({ type: "SET_POKEMON", payload: data })
      })
      setIsChecking(false)
    }, 1000) // 1s delay for transition effect
  }

  useEffect(() => {
    fetchPokemon().then((data) => {
      dispatch({ type: "SET_POKEMON", payload: data })
    })
  }, [dispatch])

  useEffect(() => {
    if (score >= 100) {
      confetti({
        particleCount: 200,
        spread: 80,
        origin: { y: 0.6 }
      })
    }
  }, [score])

  return (
    <div className="border border-gray-300 rounded-md flex flex-col items-center justify-center p-4 mx-16 transition-all duration-500">
      {Pokemon.imageURL && (
        <img
          src={Pokemon.imageURL}
          className={`h-52 ${isChecking ? 'opacity-50' : 'opacity-100'} transition-opacity duration-500`}
          alt={Pokemon.name}
        />
      )}
      <form onSubmit={checkAnswer}>
        <input
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Enter Pokemon Name"
          className="border-b-1 border-gray-500 w-100 focus:outline-none my-6 mx-24 p-2"
          disabled={isChecking}
        />
        <button
          type="submit"
          className="bg-emerald-500 hover:bg-emerald-600 cursor-pointer text-white rounded-md w-100 mx-24 p-2"
          disabled={isChecking}
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default PokeCard
