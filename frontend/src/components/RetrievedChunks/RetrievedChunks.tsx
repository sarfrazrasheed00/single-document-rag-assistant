
import { useState } from 'react';
import './RetrievedChunks.css';

interface RetrievedChunk {
  id: number;
  content: string;
  source: string;
  location: string;
  score: number;
}

interface RetrievedChunksProps {
  chunks: RetrievedChunk[];
}

function RetrievedChunks({ chunks }: RetrievedChunksProps) {
  const [expandedChunk, setExpandedChunk] = useState<number | null>(null);

  if (chunks.length === 0) {
    return null;
  }

  return (
    <section className="retrieved-chunks">
      <div className="chunks-header">
        <div>
          <h2>Retrieved Chunks</h2>
          <p>Relevant document sections used for answering</p>
        </div>

        <span className="chunks-count">
          Top-K: {chunks.length}
        </span>
      </div>

      <div className="chunks-list">
        {chunks.map((chunk, index) => (
          <div className="chunk-card" key={chunk.id}>
            <button
              type="button"
              className="chunk-toggle"
              aria-expanded={expandedChunk === chunk.id}
              onClick={() =>
                setExpandedChunk(
                  expandedChunk === chunk.id ? null : chunk.id
                )
              }
            >
              <div className="chunk-info">
                <span className="chunk-number">
                  Chunk {index + 1}
                </span>

                <span className="chunk-location">
                  {chunk.location}
                </span>
              </div>

              <div className="chunk-actions">
                <span className="chunk-score">
                  Score: {chunk.score.toFixed(2)}
                </span>

                <span className="chunk-arrow">
                  {expandedChunk === chunk.id ? '−' : '+'}
                </span>
              </div>
            </button>

            {expandedChunk === chunk.id && (
              <div className="chunk-body">
                <p>{chunk.content}</p>
                <span>Source: {chunk.source}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default RetrievedChunks;
export type { RetrievedChunk };
