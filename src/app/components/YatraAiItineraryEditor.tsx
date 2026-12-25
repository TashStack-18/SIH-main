'use client';

import React, { useState } from 'react';
import type { Itinerary } from '@/src/types/itinerary';
import { RecommendationEngine, OptimizationResult } from '@/src/lib/itinerary/recommendationEngine';

interface YatraAiItineraryEditorProps {
  itinerary: Itinerary;
  onApplyChanges: (optimizedItinerary: Itinerary) => void;
  onClose?: () => void;
}

export function YatraAiItineraryEditor({
  itinerary,
  onApplyChanges,
  onClose,
}: YatraAiItineraryEditorProps) {
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [proposal, setProposal] = useState<OptimizationResult | null>(null);

  const quickPrompts = [
    'Make this trip more relaxed',
    'Add photography spots',
    'Remove longest drive',
    'Give me a free afternoon',
    'Optimize route to save distance',
  ];

  const handleProcessAiEdit = (commandText: string) => {
    const text = (commandText || prompt).trim();
    if (!text) return;

    setIsProcessing(true);
    setProposal(null);

    setTimeout(() => {
      let targetStyle = itinerary.travelStyle || 'BALANCED';

      if (text.toLowerCase().includes('relaxed') || text.toLowerCase().includes('free afternoon')) {
        targetStyle = 'RELAXED';
      } else if (text.toLowerCase().includes('photo')) {
        targetStyle = 'PHOTOGRAPHY';
      } else if (text.toLowerCase().includes('adventure') || text.toLowerCase().includes('fast')) {
        targetStyle = 'ADVENTURE';
      } else if (text.toLowerCase().includes('culture') || text.toLowerCase().includes('heritage')) {
        targetStyle = 'CULTURAL';
      }

      const result = RecommendationEngine.optimizeItinerary(itinerary, targetStyle);

      // Add custom AI explanation to changes
      result.changes.unshift({
        type: 'TIME_ADJUSTED',
        description: `Applied Yatra AI transformation for "${text}"`,
        impact: `Rebalanced pacing to ${targetStyle.toLowerCase()} rhythm with 18% transit buffer.`,
      });

      setProposal(result);
      setIsProcessing(false);
    }, 600);
  };

  const handleConfirm = () => {
    if (proposal) {
      onApplyChanges(proposal.itinerary);
      setProposal(null);
      setPrompt('');
      onClose?.();
    }
  };

  return (
    <div
      className="yatra-ai-editor-card"
      style={{
        background: 'var(--color-board-dark)',
        border: '1px solid var(--color-board-dark-raised)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-xl)',
        color: 'var(--color-on-board-dark)',
        boxShadow: 'var(--shadow-elevated)',
        marginBottom: 'var(--space-xl)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: 'var(--text-xl)' }}>🤖</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', color: 'var(--color-on-board-dark)' }}>
              Yatra AI Itinerary Co-Editor
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-on-board-dark-muted)', fontWeight: 600 }}>
              Grounded in Verified UT Tourism Knowledge • Preview Before Applying
            </div>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="btn btn-sm btn-ghost"
            style={{ background: 'transparent', color: 'var(--color-on-board-dark)', borderRadius: '50%', width: '32px', height: '32px', padding: 0 }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Prompt Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleProcessAiEdit(prompt);
        }}
        style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}
      >
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="E.g. Make this trip more relaxed, add photography stops, reduce travel..."
          style={{
            flex: 1,
            background: 'var(--color-board-dark-raised)',
            border: '1px solid color-mix(in srgb, var(--color-on-board-dark) 35%, transparent)',
            borderRadius: 'var(--radius-pill)',
            padding: '10px 18px',
            color: 'var(--color-on-board-dark)',
            fontSize: 'var(--text-sm)',
          }}
        />
        <button
          type="submit"
          disabled={isProcessing || !prompt.trim()}
          className="btn btn-primary"
          style={{
            ...(proposal && {
              background: 'var(--color-board-dark-raised)',
              color: 'var(--color-on-board-dark)',
              border: '1px solid color-mix(in srgb, var(--color-on-board-dark) 35%, transparent)',
            }),
            fontWeight: 700,
            borderRadius: 'var(--radius-pill)',
            padding: '10px 20px',
            opacity: isProcessing || !prompt.trim() ? 0.6 : 1,
          }}
        >
          {isProcessing ? 'Thinking…' : '✦ Ask AI'}
        </button>
      </form>

      {/* Quick Prompt Pills */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setPrompt(qp);
              handleProcessAiEdit(qp);
            }}
            style={{
              background: 'var(--color-board-dark-raised)',
              border: '1px solid color-mix(in srgb, var(--color-on-board-dark) 20%, transparent)',
              borderRadius: '9999px',
              padding: '4px 12px',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-on-board-dark)',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Change Confirmation Preview Diff */}
      {proposal && (
        <div
          style={{
            background: 'var(--color-board-dark-raised)',
            borderRadius: 'var(--radius-lg)',
            padding: '16px',
            border: '1px solid color-mix(in srgb, var(--color-on-board-dark) 20%, transparent)',
            marginTop: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
            <span style={{ color: 'var(--color-on-image-accent)', fontWeight: 700 }}>⚡ PROPOSED CHANGES PREVIEW</span>
            <span className="badge badge-warning" style={{ fontSize: 'var(--text-xs)', marginLeft: 'auto' }}>
              Requires Confirmation
            </span>
          </div>

          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-on-board-dark)', marginBottom: '12px' }}>
            {proposal.summary}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
            {proposal.changes.map((c, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--color-board-dark)',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  fontSize: 'var(--text-xs)',
                }}
              >
                <div style={{ fontWeight: 700, color: 'var(--color-on-board-dark)' }}>{c.description}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-on-board-dark-muted)', marginTop: '2px' }}>
                  Impact: {c.impact}
                </div>
              </div>
            ))}
          </div>

          {/* Action Confirmation Buttons */}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => setProposal(null)}
              className="btn btn-sm btn-ghost"
              style={{ background: 'transparent', color: 'var(--color-on-board-dark-muted)' }}
            >
              Discard
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="btn btn-sm btn-primary"
              style={{
                fontWeight: 700,
                padding: '8px 18px',
              }}
            >
              ✓ Apply Changes to Itinerary
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
