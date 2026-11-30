"use client"

import { useState } from "react"
import {
  Brain,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  HelpCircle,
  Shield,
  ArrowRight,
  Trophy,
} from "lucide-react"
import { usePatientPortal } from "@/src/context/PatientPortalContext"
import { AudioInstructionButton } from "../components/AudioInstructionButton"
import {
  PICTURE_QUESTIONS,
  SEQUENCE_BANK,
  type PictureQuestion,
  type SequenceQuestion,
} from "@/src/data/cognitiveGamesData"

type ActiveGame = "menu" | "matching" | "recognition" | "sequence"

interface MemoryCard {
  uniqueId: number
  pairId: string
  name: string
  imageUrl: string
  isFlipped: boolean
  isMatched: boolean
}

// Available Memory Card Pool
const MEMORY_PAIR_POOL = [
  { pairId: "sun", name: "Bright Sun", imageUrl: "/images/games/sun.svg" },
  { pairId: "flower", name: "Pink Flower", imageUrl: "/images/games/flower.svg" },
  { pairId: "apple", name: "Red Apple", imageUrl: "/images/games/apple.svg" },
  { pairId: "cat", name: "Friendly Cat", imageUrl: "/images/games/cat.svg" },
  { pairId: "bird", name: "Songbird", imageUrl: "/images/games/bird.svg" },
  { pairId: "coffee", name: "Warm Coffee", imageUrl: "/images/games/coffee.svg" },
  { pairId: "tree", name: "Pine Tree", imageUrl: "/images/games/tree.svg" },
  { pairId: "banana", name: "Ripe Banana", imageUrl: "/images/games/banana.svg" },
]

export function BrainGamesTab() {
  const { recordGameCompletion } = usePatientPortal()
  const [activeGame, setActiveGame] = useState<ActiveGame>("menu")

  // =========================================================================
  // GAME 1: MEMORY CARD MATCHING
  // =========================================================================
  const [matchingDifficulty, setMatchingDifficulty] = useState<"easy" | "normal">("normal")
  const [memoryCards, setMemoryCards] = useState<MemoryCard[]>([])
  const [selectedCards, setSelectedCards] = useState<number[]>([]) // Indices of currently flipped cards
  const [isEvaluatingMatch, setIsEvaluatingMatch] = useState(false)
  const [matchesFound, setMatchesFound] = useState(0)
  const [matchingAttempts, setMatchingAttempts] = useState(0)
  const [matchingComplete, setMatchingComplete] = useState(false)
  const [matchBannerMessage, setMatchBannerMessage] = useState<string | null>(null)

  function initializeMemoryGame(difficulty: "easy" | "normal" = matchingDifficulty) {
    // 2 pairs (4 cards) for easy, 4 pairs (8 cards) for normal
    const pairsCount = difficulty === "easy" ? 2 : 4
    const selectedPairs = [...MEMORY_PAIR_POOL].sort(() => Math.random() - 0.5).slice(0, pairsCount)

    const deck: MemoryCard[] = []
    let idCounter = 1
    selectedPairs.forEach((pair) => {
      // Add two of each
      deck.push({
        uniqueId: idCounter++,
        pairId: pair.pairId,
        name: pair.name,
        imageUrl: pair.imageUrl,
        isFlipped: false,
        isMatched: false,
      })
      deck.push({
        uniqueId: idCounter++,
        pairId: pair.pairId,
        name: pair.name,
        imageUrl: pair.imageUrl,
        isFlipped: false,
        isMatched: false,
      })
    })

    // Shuffle deck
    const shuffled = deck.sort(() => Math.random() - 0.5)
    setMemoryCards(shuffled)
    setSelectedCards([])
    setIsEvaluatingMatch(false)
    setMatchesFound(0)
    setMatchingAttempts(0)
    setMatchingComplete(false)
    setMatchBannerMessage(null)
  }

  function handleCardClick(index: number) {
    if (
      isEvaluatingMatch ||
      selectedCards.length >= 2 ||
      selectedCards.includes(index) ||
      memoryCards[index].isMatched
    ) {
      return
    }

    // Flip card
    const nextCards = memoryCards.map((c, i) => (i === index ? { ...c, isFlipped: true } : c))
    setMemoryCards(nextCards)
    const newSelected = [...selectedCards, index]
    setSelectedCards(newSelected)

    if (newSelected.length === 2) {
      setIsEvaluatingMatch(true)
      setMatchingAttempts((prev) => prev + 1)

      const cardA = nextCards[newSelected[0]]
      const cardB = nextCards[newSelected[1]]

      if (cardA.pairId === cardB.pairId) {
        // MATCH FOUND!
        setTimeout(() => {
          setMemoryCards((prev) =>
            prev.map((c, i) =>
              i === newSelected[0] || i === newSelected[1]
                ? { ...c, isMatched: true, isFlipped: true }
                : c
            )
          )
          const newMatches = matchesFound + 1
          setMatchesFound(newMatches)
          setSelectedCards([])
          setIsEvaluatingMatch(false)
          setMatchBannerMessage(`Wonderful match! You found both ${cardA.name} cards!`)

          const targetPairs = matchingDifficulty === "easy" ? 2 : 4
          if (newMatches >= targetPairs) {
            setMatchingComplete(true)
            recordGameCompletion("matching", "Memory Card Matching")
          }
        }, 500)
      } else {
        // NO MATCH - Gentle reset
        setMatchBannerMessage("Not quite a match. Take your time to remember their spots!")
        setTimeout(() => {
          setMemoryCards((prev) =>
            prev.map((c, i) =>
              i === newSelected[0] || i === newSelected[1]
                ? { ...c, isFlipped: false }
                : c
            )
          )
          setSelectedCards([])
          setIsEvaluatingMatch(false)
          setMatchBannerMessage(null)
        }, 1100)
      }
    }
  }

  // =========================================================================
  // GAME 2: PICTURE RECOGNITION
  // =========================================================================
  const [shuffledPicQuestions, setShuffledPicQuestions] = useState<PictureQuestion[]>(() =>
    [...PICTURE_QUESTIONS].sort(() => Math.random() - 0.5)
  )
  const [picIndex, setPicIndex] = useState(0)
  const [selectedPicOptionId, setSelectedPicOptionId] = useState<string | null>(null)
  const [picFeedback, setPicFeedback] = useState<string | null>(null)
  const [picAnsweredCorrectly, setPicAnsweredCorrectly] = useState(false)
  const [picTotalCorrect, setPicTotalCorrect] = useState(0)
  const [picGameComplete, setPicGameComplete] = useState(false)

  const currentPicQ = shuffledPicQuestions[picIndex] || PICTURE_QUESTIONS[0]

  function handlePicChoice(optionId: string, isCorrect: boolean) {
    if (selectedPicOptionId !== null) return // Already picked for this round
    setSelectedPicOptionId(optionId)

    if (isCorrect) {
      setPicAnsweredCorrectly(true)
      setPicTotalCorrect((prev) => prev + 1)
      setPicFeedback(currentPicQ.encouragement)
    } else {
      setPicAnsweredCorrectly(false)
      setPicFeedback("That's okay! Take another gentle look at the cards.")
    }
  }

  function nextPicQuestion() {
    if (picIndex + 1 < shuffledPicQuestions.length) {
      setPicIndex((prev) => prev + 1)
      setSelectedPicOptionId(null)
      setPicFeedback(null)
      setPicAnsweredCorrectly(false)
    } else {
      setPicGameComplete(true)
      recordGameCompletion("recognition", "Picture Recognition")
    }
  }

  function restartPicGame() {
    setShuffledPicQuestions([...PICTURE_QUESTIONS].sort(() => Math.random() - 0.5))
    setPicIndex(0)
    setSelectedPicOptionId(null)
    setPicFeedback(null)
    setPicAnsweredCorrectly(false)
    setPicTotalCorrect(0)
    setPicGameComplete(false)
  }

  // =========================================================================
  // GAME 3: NUMBER SEQUENCE (32 QUESTION BANK)
  // =========================================================================
  const [shuffledSequences, setShuffledSequences] = useState<SequenceQuestion[]>(() =>
    [...SEQUENCE_BANK].sort(() => Math.random() - 0.5).slice(0, 10) // 10 non-repeating questions per session
  )
  const [seqIndex, setSeqIndex] = useState(0)
  const [selectedSeqVal, setSelectedSeqVal] = useState<number | null>(null)
  const [seqFeedback, setSeqFeedback] = useState<string | null>(null)
  const [seqTotalCorrect, setSeqTotalCorrect] = useState(0)
  const [seqGameComplete, setSeqGameComplete] = useState(false)

  const currentSeq = shuffledSequences[seqIndex] || SEQUENCE_BANK[0]

  function handleSeqChoice(val: number) {
    if (selectedSeqVal !== null) return
    setSelectedSeqVal(val)

    if (val === currentSeq.correctAnswer) {
      setSeqTotalCorrect((prev) => prev + 1)
      setSeqFeedback(`Great job! ${currentSeq.explanation}`)
    } else {
      setSeqFeedback(`Nice try! The correct number was ${currentSeq.correctAnswer}. ${currentSeq.explanation}`)
    }
  }

  function nextSeqQuestion() {
    if (seqIndex + 1 < shuffledSequences.length) {
      setSeqIndex((prev) => prev + 1)
      setSelectedSeqVal(null)
      setSeqFeedback(null)
    } else {
      setSeqGameComplete(true)
      recordGameCompletion("sequence", "Number Sequence")
    }
  }

  function restartSeqGame() {
    setShuffledSequences([...SEQUENCE_BANK].sort(() => Math.random() - 0.5).slice(0, 10))
    setSeqIndex(0)
    setSelectedSeqVal(null)
    setSeqFeedback(null)
    setSeqTotalCorrect(0)
    setSeqGameComplete(false)
  }

  // Helper to open a game with fresh initialization
  function openGame(game: ActiveGame) {
    if (game === "matching") {
      initializeMemoryGame(matchingDifficulty)
    } else if (game === "recognition") {
      restartPicGame()
    } else if (game === "sequence") {
      restartSeqGame()
    }
    setActiveGame(game)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="portal-content-wrap">
      {/* Reassurance Banner */}
      <div className="medical-gentle-notice">
        <Shield size={18} />
        <span>
          These calm cognitive activities are designed for relaxed practice and daily mental engagement.
          They are enjoyable exercises and do not measure clinical medical status.
        </span>
      </div>

      {/* ===================================================================
          MAIN GAME SELECTION MENU
          =================================================================== */}
      {activeGame === "menu" && (
        <section className="portal-card" aria-labelledby="games-menu-heading">
          <div className="portal-card__header-row">
            <div className="portal-card__icon-badge portal-card__icon-badge--primary">
              <Brain size={24} />
            </div>
            <div>
              <span className="portal-card__label">Gentle Practice</span>
              <h2 id="games-menu-heading">Choose a Brain Activity</h2>
            </div>
            <AudioInstructionButton
              textToSpeak="Choose a brain game from the three cards below. You can play Picture Recognition with clear pictures, Memory Card Matching, or Number Sequences."
              label="Listen to options"
            />
          </div>

          <p className="section-instruction-hint">
            Play at your own relaxed pace. There are no timers, no countdowns, and no pressure.
          </p>

          <div className="games-menu-grid">
            {/* Game 1: Picture Recognition */}
            <article className="game-selection-card">
              <div className="game-selection-card__icon" style={{ background: "#fef2f2" }}>
                <img src="/images/games/apple.svg" alt="Picture Recognition" style={{ width: 42, height: 42 }} />
              </div>
              <div className="game-selection-card__content">
                <h3>1. Picture Recognition</h3>
                <p>Identify familiar objects, fruits, and animals using clear, colorful illustrations.</p>
                <button
                  type="button"
                  className="button button--primary button--full"
                  onClick={() => openGame("recognition")}
                >
                  Play Picture Recognition <ArrowRight size={16} />
                </button>
              </div>
            </article>

            {/* Game 2: Memory Card Matching */}
            <article className="game-selection-card">
              <div className="game-selection-card__icon" style={{ background: "#fefce8" }}>
                <img src="/images/games/sun.svg" alt="Memory Cards" style={{ width: 42, height: 42 }} />
              </div>
              <div className="game-selection-card__content">
                <h3>2. Memory Card Matching</h3>
                <p>Flip cards in an interactive grid to reveal and pair familiar pictures with no rush.</p>
                <button
                  type="button"
                  className="button button--primary button--full"
                  onClick={() => openGame("matching")}
                >
                  Play Memory Matching <ArrowRight size={16} />
                </button>
              </div>
            </article>

            {/* Game 3: Number Sequence */}
            <article className="game-selection-card">
              <div className="game-selection-card__icon" style={{ background: "#dce9df" }}>
                <Sparkles size={32} style={{ color: "#20574c" }} />
              </div>
              <div className="game-selection-card__content">
                <h3>3. Number Sequence</h3>
                <p>Complete simple number rhythms with skip counting and alternating sequences.</p>
                <button
                  type="button"
                  className="button button--primary button--full"
                  onClick={() => openGame("sequence")}
                >
                  Play Number Sequence <ArrowRight size={16} />
                </button>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* ===================================================================
          GAME 1: MEMORY CARD MATCHING (PROPER GRID & FLIP LOGIC)
          =================================================================== */}
      {activeGame === "matching" && (
        <section className="portal-card" aria-labelledby="matching-game-title">
          <div className="game-top-bar">
            <button
              type="button"
              className="button button--portal button--small"
              onClick={() => setActiveGame("menu")}
            >
              &larr; Back to Game Menu
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {/* Difficulty Selector */}
              <div style={{ display: "inline-flex", background: "#f0f4f1", borderRadius: 14, padding: 3 }}>
                <button
                  type="button"
                  onClick={() => {
                    setMatchingDifficulty("easy")
                    initializeMemoryGame("easy")
                  }}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 12,
                    fontSize: 12,
                    fontWeight: 700,
                    border: "none",
                    cursor: "pointer",
                    backgroundColor: matchingDifficulty === "easy" ? "#286b5d" : "transparent",
                    color: matchingDifficulty === "easy" ? "#ffffff" : "#66716a",
                  }}
                >
                  4 Cards (Easy)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMatchingDifficulty("normal")
                    initializeMemoryGame("normal")
                  }}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 12,
                    fontSize: 12,
                    fontWeight: 700,
                    border: "none",
                    cursor: "pointer",
                    backgroundColor: matchingDifficulty === "normal" ? "#286b5d" : "transparent",
                    color: matchingDifficulty === "normal" ? "#ffffff" : "#66716a",
                  }}
                >
                  8 Cards (Normal)
                </button>
              </div>
              <AudioInstructionButton
                textToSpeak="Tap on any card to turn it over and reveal its picture. Then tap another card to find its matching pair."
                label="Listen to rules"
              />
            </div>
          </div>

          <div className="game-title-wrap" style={{ textAlign: "center", margin: "10px 0 16px" }}>
            <h2 id="matching-game-title" style={{ fontSize: 24, color: "#20574c" }}>
              Memory Card Matching
            </h2>
            <p style={{ fontSize: 15, color: "#66716a", margin: "4px 0 0" }}>
              Pairs matched: <strong>{matchesFound} / {matchingDifficulty === "easy" ? 2 : 4}</strong> • Attempts: <strong>{matchingAttempts}</strong>
            </p>
          </div>

          {matchBannerMessage && (
            <div
              style={{
                background: "#eaf3ed",
                border: "1px solid #c3d6cb",
                borderRadius: 14,
                padding: "10px 18px",
                textAlign: "center",
                color: "#20574c",
                fontWeight: 700,
                fontSize: 14,
                maxWidth: 500,
                margin: "0 auto 16px",
              }}
              role="status"
            >
              <Sparkles size={16} style={{ display: "inline", marginRight: 6, verticalAlign: "middle" }} />
              {matchBannerMessage}
            </div>
          )}

          {/* Cards Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: matchingDifficulty === "easy" ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
              gap: 16,
              maxWidth: matchingDifficulty === "easy" ? 380 : 640,
              margin: "10px auto 24px",
            }}
            role="region"
            aria-label="Memory Card Matching Grid"
          >
            {memoryCards.map((card, idx) => {
              const isRevealed = card.isFlipped || card.isMatched
              return (
                <button
                  key={`${card.uniqueId}-${idx}`}
                  type="button"
                  onClick={() => handleCardClick(idx)}
                  disabled={card.isMatched || isEvaluatingMatch}
                  style={{
                    aspectRatio: "1",
                    borderRadius: 20,
                    border: card.isMatched
                      ? "2px solid #286b5d"
                      : isRevealed
                      ? "2px solid #286b5d"
                      : "2px solid #dce9df",
                    backgroundColor: card.isMatched
                      ? "#dce9df"
                      : isRevealed
                      ? "#ffffff"
                      : "#f7f9f7",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: card.isMatched ? "default" : "pointer",
                    padding: 12,
                    boxShadow: isRevealed
                      ? "0 8px 18px rgba(40, 107, 93, 0.12)"
                      : "0 2px 6px rgba(0, 0, 0, 0.03)",
                    transition: "transform 0.25s ease, background-color 0.25s ease",
                    transform: isRevealed ? "scale(1.02)" : "scale(1)",
                  }}
                  aria-label={isRevealed ? `${card.name}` : "Card hidden. Tap to reveal."}
                >
                  {isRevealed ? (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                      <img
                        src={card.imageUrl}
                        alt={card.name}
                        style={{ width: matchingDifficulty === "easy" ? 72 : 54, height: matchingDifficulty === "easy" ? 72 : 54, objectFit: "contain" }}
                      />
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#20574c" }}>
                        {card.name}
                      </span>
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, color: "#286b5d" }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#dce9df", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <HelpCircle size={24} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#66716a" }}>
                        Tap me
                      </span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          {/* Victory Modal/Banner */}
          {matchingComplete && (
            <div
              style={{
                background: "linear-gradient(135deg, #eaf3ed 0%, #ffffff 100%)",
                border: "2px solid #286b5d",
                borderRadius: 22,
                padding: "24px 28px",
                textAlign: "center",
                maxWidth: 520,
                margin: "10px auto 20px",
                boxShadow: "0 10px 25px rgba(40, 107, 93, 0.1)",
              }}
              role="status"
            >
              <CheckCircle2 size={44} style={{ color: "#286b5d", margin: "0 auto 10px" }} />
              <h3 style={{ fontSize: 22, fontWeight: 800, color: "#20574c", margin: "0 0 6px" }}>
                Splendid! You matched all the cards!
              </h3>
              <p style={{ fontSize: 15, color: "#4a5750", margin: "0 0 16px" }}>
                You completed the game in {matchingAttempts} relaxed attempts. Great job exercising your visual memory!
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="button button--primary"
                  onClick={() => initializeMemoryGame()}
                >
                  <RotateCcw size={16} /> Play Again
                </button>
                <button
                  type="button"
                  className="button button--portal"
                  onClick={() => setActiveGame("menu")}
                >
                  Back to Games
                </button>
              </div>
            </div>
          )}

          {!matchingComplete && (
            <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 10 }}>
              <button
                type="button"
                className="button button--portal button--small"
                onClick={() => initializeMemoryGame()}
              >
                <RotateCcw size={15} /> Shuffle & Restart
              </button>
            </div>
          )}
        </section>
      )}

      {/* ===================================================================
          GAME 2: PICTURE RECOGNITION (ACTUAL PICTURES & RESPONSIVE CARDS)
          =================================================================== */}
      {activeGame === "recognition" && (
        <section className="portal-card" aria-labelledby="pic-game-title">
          <div className="game-top-bar">
            <button
              type="button"
              className="button button--portal button--small"
              onClick={() => setActiveGame("menu")}
            >
              &larr; Back to Game Menu
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#286b5d" }}>
                Question {picIndex + 1} of {shuffledPicQuestions.length}
              </span>
              <AudioInstructionButton
                textToSpeak={currentPicQ.question}
                label="Listen to question"
              />
            </div>
          </div>

          {!picGameComplete ? (
            <>
              <div className="game-title-wrap" style={{ textAlign: "center", margin: "10px 0 20px" }}>
                <h2 id="pic-game-title" style={{ fontSize: 24, color: "#20574c" }}>
                  Picture Recognition
                </h2>
                <p style={{ fontSize: 19, fontWeight: 700, color: "#303a35", maxWidth: 600, margin: "8px auto 0" }}>
                  {currentPicQ.question}
                </p>
              </div>

              {/* 4 Image Cards in a Responsive Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: 18,
                  maxWidth: 720,
                  margin: "10px auto 24px",
                }}
              >
                {currentPicQ.options.map((opt) => {
                  const isSelected = selectedPicOptionId === opt.id
                  let cardBorder = "2px solid #e4e8e2"
                  let cardBg = "#ffffff"

                  if (isSelected) {
                    if (opt.isCorrect) {
                      cardBorder = "3px solid #16a34a"
                      cardBg = "#f0fdf4"
                    } else {
                      cardBorder = "3px solid #ef4444"
                      cardBg = "#fef2f2"
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handlePicChoice(opt.id, opt.isCorrect)}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        padding: "18px 16px",
                        borderRadius: 22,
                        border: cardBorder,
                        backgroundColor: cardBg,
                        cursor: selectedPicOptionId !== null ? "default" : "pointer",
                        boxShadow: isSelected
                          ? "0 8px 20px rgba(0,0,0,0.08)"
                          : "0 2px 8px rgba(0,0,0,0.02)",
                        transition: "all 0.2s ease",
                      }}
                      disabled={selectedPicOptionId !== null}
                    >
                      <div
                        style={{
                          width: "100%",
                          aspectRatio: "1",
                          maxWidth: 130,
                          borderRadius: 16,
                          overflow: "hidden",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginBottom: 12,
                          background: "#f7f9f7",
                        }}
                      >
                        <img
                          src={opt.imageUrl}
                          alt={opt.label}
                          style={{ width: "85%", height: "85%", objectFit: "contain" }}
                        />
                      </div>
                      <strong style={{ fontSize: 16, color: "#20574c", textAlign: "center" }}>
                        {opt.label}
                      </strong>
                    </button>
                  )
                })}
              </div>

              {/* Feedback Pill */}
              {picFeedback && (
                <div
                  style={{
                    background: picAnsweredCorrectly ? "#eaf3ed" : "#fef2f2",
                    border: picAnsweredCorrectly ? "1px solid #c3d6cb" : "1px solid #fecaca",
                    color: picAnsweredCorrectly ? "#20574c" : "#991b1b",
                    borderRadius: 14,
                    padding: "12px 20px",
                    textAlign: "center",
                    fontWeight: 700,
                    fontSize: 15,
                    maxWidth: 560,
                    margin: "0 auto 20px",
                  }}
                  role="status"
                >
                  <Sparkles size={18} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
                  {picFeedback}
                </div>
              )}

              {/* Next Button */}
              {selectedPicOptionId !== null && (
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <button
                    type="button"
                    className="button button--primary button--large-action"
                    onClick={nextPicQuestion}
                  >
                    Next Question <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Picture Game Victory */
            <div
              style={{
                background: "linear-gradient(135deg, #eaf3ed 0%, #ffffff 100%)",
                border: "2px solid #286b5d",
                borderRadius: 22,
                padding: "32px 28px",
                textAlign: "center",
                maxWidth: 520,
                margin: "20px auto",
                boxShadow: "0 10px 25px rgba(40, 107, 93, 0.1)",
              }}
              role="status"
            >
              <Trophy size={48} style={{ color: "#286b5d", margin: "0 auto 12px" }} />
              <h3 style={{ fontSize: 24, fontWeight: 800, color: "#20574c", margin: "0 0 8px" }}>
                Heartwarming Job!
              </h3>
              <p style={{ fontSize: 16, color: "#4a5750", margin: "0 0 20px" }}>
                You identified {picTotalCorrect} out of {shuffledPicQuestions.length} picture questions accurately!
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="button button--primary"
                  onClick={restartPicGame}
                >
                  <RotateCcw size={16} /> Play Again
                </button>
                <button
                  type="button"
                  className="button button--portal"
                  onClick={() => setActiveGame("menu")}
                >
                  Back to Games
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ===================================================================
          GAME 3: NUMBER SEQUENCE (32 QUESTION BANK WITH CATEGORIES)
          =================================================================== */}
      {activeGame === "sequence" && (
        <section className="portal-card" aria-labelledby="seq-game-title">
          <div className="game-top-bar">
            <button
              type="button"
              className="button button--portal button--small"
              onClick={() => setActiveGame("menu")}
            >
              &larr; Back to Game Menu
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#286b5d" }}>
                Question {seqIndex + 1} of {shuffledSequences.length}
              </span>
              <AudioInstructionButton
                textToSpeak={`Look at the sequence: ${currentSeq.sequence}. ${currentSeq.prompt}`}
                label="Listen to sequence"
              />
            </div>
          </div>

          {!seqGameComplete ? (
            <>
              <div className="game-title-wrap" style={{ textAlign: "center", margin: "10px 0 16px" }}>
                <span
                  style={{
                    display: "inline-block",
                    padding: "4px 12px",
                    borderRadius: 12,
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    background: "#dce9df",
                    color: "#20574c",
                    marginBottom: 8,
                  }}
                >
                  {currentSeq.category}
                </span>
                <h2 id="seq-game-title" style={{ fontSize: 24, color: "#20574c" }}>
                  Number Sequence
                </h2>
                <p style={{ fontSize: 17, color: "#66716a", margin: "4px 0 0" }}>
                  {currentSeq.prompt}
                </p>
              </div>

              {/* Sequence Display Box */}
              <div
                style={{
                  background: "#f7f9f7",
                  border: "2px dashed #c3d6cb",
                  borderRadius: 20,
                  padding: "24px 32px",
                  maxWidth: 520,
                  margin: "12px auto 28px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: 32,
                    fontWeight: 800,
                    color: "#20574c",
                    letterSpacing: 2,
                  }}
                >
                  {currentSeq.sequence}
                </div>
              </div>

              {/* Large Answer Choices */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 18,
                  maxWidth: 480,
                  margin: "0 auto 24px",
                  flexWrap: "wrap",
                }}
              >
                {currentSeq.options.map((val) => {
                  const isSelected = selectedSeqVal === val
                  let btnBg = "#ffffff"
                  let btnBorder = "2px solid #286b5d"
                  let btnColor = "#20574c"

                  if (isSelected) {
                    if (val === currentSeq.correctAnswer) {
                      btnBg = "#286b5d"
                      btnBorder = "2px solid #286b5d"
                      btnColor = "#ffffff"
                    } else {
                      btnBg = "#fee2e2"
                      btnBorder = "2px solid #ef4444"
                      btnColor = "#991b1b"
                    }
                  }

                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => handleSeqChoice(val)}
                      disabled={selectedSeqVal !== null}
                      style={{
                        minWidth: 84,
                        height: 72,
                        borderRadius: 18,
                        border: btnBorder,
                        backgroundColor: btnBg,
                        color: btnColor,
                        fontSize: 26,
                        fontWeight: 800,
                        cursor: selectedSeqVal !== null ? "default" : "pointer",
                        boxShadow: "0 4px 12px rgba(40, 107, 93, 0.08)",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {val}
                    </button>
                  )
                })}
              </div>

              {/* Gentle Feedback */}
              {seqFeedback && (
                <div
                  style={{
                    background: selectedSeqVal === currentSeq.correctAnswer ? "#eaf3ed" : "#fef2f2",
                    border: selectedSeqVal === currentSeq.correctAnswer ? "1px solid #c3d6cb" : "1px solid #fecaca",
                    color: selectedSeqVal === currentSeq.correctAnswer ? "#20574c" : "#991b1b",
                    borderRadius: 14,
                    padding: "12px 20px",
                    textAlign: "center",
                    fontWeight: 700,
                    fontSize: 15,
                    maxWidth: 560,
                    margin: "0 auto 20px",
                  }}
                  role="status"
                >
                  <Sparkles size={18} style={{ display: "inline", marginRight: 8, verticalAlign: "middle" }} />
                  {seqFeedback}
                </div>
              )}

              {/* Next Sequence Button */}
              {selectedSeqVal !== null && (
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <button
                    type="button"
                    className="button button--primary button--large-action"
                    onClick={nextSeqQuestion}
                  >
                    Next Sequence <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Sequence Game Victory */
            <div
              style={{
                background: "linear-gradient(135deg, #eaf3ed 0%, #ffffff 100%)",
                border: "2px solid #286b5d",
                borderRadius: 22,
                padding: "32px 28px",
                textAlign: "center",
                maxWidth: 520,
                margin: "20px auto",
                boxShadow: "0 10px 25px rgba(40, 107, 93, 0.1)",
              }}
              role="status"
            >
              <Trophy size={48} style={{ color: "#286b5d", margin: "0 auto 12px" }} />
              <h3 style={{ fontSize: 24, fontWeight: 800, color: "#20574c", margin: "0 0 8px" }}>
                Fantastic Effort!
              </h3>
              <p style={{ fontSize: 16, color: "#4a5750", margin: "0 0 20px" }}>
                You completed this session with {seqTotalCorrect} out of {shuffledSequences.length} sequences correct!
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="button button--primary"
                  onClick={restartSeqGame}
                >
                  <RotateCcw size={16} /> Play Another 10 Questions
                </button>
                <button
                  type="button"
                  className="button button--portal"
                  onClick={() => setActiveGame("menu")}
                >
                  Back to Games
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  )
}
