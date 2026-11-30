"use client"

import { Heart, Volume2, ArrowLeft, ArrowRight } from "lucide-react"
import { usePatientPortal } from "@/src/context/PatientPortalContext"
import { AudioInstructionButton } from "../components/AudioInstructionButton"

export function MemoriesTab() {
  const { memories, selectedMemory, setSelectedMemory, speakText } = usePatientPortal()

  return (
    <div className="portal-content-wrap">
      {/* If a memory is opened in single focus view */}
      {selectedMemory ? (
        <section className="portal-card memory-focus-card" aria-labelledby="focus-memory-title">
          <div className="memory-focus-card__top-bar">
            <button
              type="button"
              className="button button--portal button--small"
              onClick={() => setSelectedMemory(null)}
            >
              <ArrowLeft size={18} /> &larr; Back to All Memories
            </button>
            <AudioInstructionButton
              textToSpeak={`${selectedMemory.personName}, ${selectedMemory.relationship}. ${selectedMemory.description}`}
              label="Read memory aloud"
            />
          </div>

          <div className="memory-focus-layout">
            <div className="memory-focus-image-wrap">
              <img
                src={selectedMemory.photoUrl}
                alt={selectedMemory.personName}
                className="memory-focus-image"
              />
            </div>

            <div className="memory-focus-details">
              <span className="memory-relationship-pill">
                <Heart size={16} /> {selectedMemory.relationship}
              </span>
              <h2 id="focus-memory-title" className="memory-person-name">
                {selectedMemory.personName}
              </h2>

              <div className="memory-story-box">
                <p className="memory-story-text">
                  &ldquo;{selectedMemory.description}&rdquo;
                </p>
              </div>

              <div className="memory-focus-actions">
                <button
                  type="button"
                  className="button button--primary button--large-action"
                  onClick={() =>
                    speakText(
                      `This is ${selectedMemory.personName}, ${selectedMemory.relationship}. ${selectedMemory.description}`
                    )
                  }
                >
                  <Volume2 size={20} /> Listen to This Story
                </button>
                <button
                  type="button"
                  className="button button--portal"
                  onClick={() => setSelectedMemory(null)}
                >
                  Close Photo
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* Gallery Overview */
        <section className="portal-card" aria-labelledby="memories-gallery-heading">
          <div className="portal-card__header-row">
            <div className="portal-card__icon-badge portal-card__icon-badge--primary">
              <Heart size={24} />
            </div>
            <div>
              <span className="portal-card__label">Familiar Faces</span>
              <h2 id="memories-gallery-heading">My Family &amp; Precious Memories</h2>
            </div>
            <AudioInstructionButton
              textToSpeak="Here are photographs of your family and loved ones. Tap any picture to see it larger and hear their story."
              label="Listen to instructions"
            />
          </div>

          <p className="section-instruction-hint">
            Tap any family photograph to see their story in large, comfortable view.
          </p>

          {memories.length === 0 ? (
            <div className="empty-memories-box">
              <Heart size={44} className="empty-heart-icon" />
              <h3>Your Memory Album is Ready</h3>
              <p>
                Photographs and memories can be uploaded by you or your connected caregiver through the portal.
              </p>
            </div>
          ) : (
            <div className="memories-gallery-grid">
              {memories.map((mem) => (
                <article
                  key={mem.id}
                  className="memory-gallery-card"
                  onClick={() => setSelectedMemory(mem)}
                >
                  <div className="memory-card-image-wrap">
                    <img src={mem.photoUrl} alt={mem.personName} className="memory-card-image" />
                    <span className="memory-card-hover-tag">Tap to view</span>
                  </div>
                  <div className="memory-card-info">
                    <span className="memory-card-relationship">{mem.relationship}</span>
                    <h3 className="memory-card-name">{mem.personName}</h3>
                    <p className="memory-card-snippet">{mem.description}</p>
                    <button
                      type="button"
                      className="button button--portal button--small button--full"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedMemory(mem)
                      }}
                    >
                      View Photo &amp; Story <ArrowRight size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
