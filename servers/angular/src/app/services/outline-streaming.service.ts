import { Injectable, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { jsonrepair } from 'jsonrepair';
import * as PresentationActions from '../store/actions/presentation.actions';

export interface StreamState {
    isStreaming: boolean;
    isLoading: boolean;
    activeSlideIndex: number | null;
    highestActiveIndex: number;
}

@Injectable({
    providedIn: 'root',
})
export class OutlineStreamingService {
    private eventSource: EventSource | null = null;
    private accumulatedChunks = '';

    // Signals for UI consumption
    streamState = signal<StreamState>({
        isStreaming: false,
        isLoading: false,
        activeSlideIndex: null,
        highestActiveIndex: -1,
    });

    private prevSlides: { content: string }[] = [];

    constructor(private store: Store) { }

    startStreaming(presentationId: string) {
        if (this.eventSource) {
            this.stopStreaming();
        }

        this.accumulatedChunks = '';
        this.prevSlides = [];
        this.streamState.set({
            isStreaming: true,
            isLoading: true,
            activeSlideIndex: null,
            highestActiveIndex: -1,
        });

        this.eventSource = new EventSource(`/api/v1/ppt/outlines/stream/${presentationId}`);

        this.eventSource.addEventListener('response', (event: any) => {
            const data = JSON.parse(event.data);
            switch (data.type) {
                case 'chunk':
                    this.handleChunk(data.chunk);
                    break;
                case 'complete':
                    this.handleComplete(data.presentation);
                    break;
                case 'closing':
                case 'error':
                    this.stopStreaming();
                    break;
            }
        });

        this.eventSource.onerror = (error) => {
            console.error('SSE Error:', error);
            this.stopStreaming();
        };
    }

    private handleChunk(chunk: string) {
        this.accumulatedChunks += chunk;
        try {
            const repairedJson = jsonrepair(this.accumulatedChunks);
            const partialData = JSON.parse(repairedJson);

            if (partialData.slides) {
                const nextSlides: { content: string }[] = partialData.slides || [];
                this.updateStreamProgress(nextSlides);
                this.store.dispatch(PresentationActions.setOutlines({ outlines: nextSlides }));
                this.streamState.update(s => ({ ...s, isLoading: false }));
            }
        } catch {
            // JSON incomplete, wait for more chunks
        }
    }

    private updateStreamProgress(nextSlides: { content: string }[]) {
        const prev = this.prevSlides;
        let changedIndex: number | null = null;
        const maxLen = Math.max(prev.length, nextSlides.length);

        for (let i = 0; i < maxLen; i++) {
            if (nextSlides[i]?.content !== prev[i]?.content) {
                changedIndex = i;
            }
        }

        if (changedIndex !== null) {
            this.streamState.update(s => {
                const nextActive = Math.max(changedIndex!, s.activeSlideIndex ?? -1);
                const nextHighest = Math.max(nextActive, s.highestActiveIndex);
                return {
                    ...s,
                    activeSlideIndex: nextActive,
                    highestActiveIndex: nextHighest,
                };
            });
        }
        this.prevSlides = nextSlides;
    }

    private handleComplete(presentation: any) {
        const outlinesData: { content: string }[] = presentation.outlines.slides;
        this.store.dispatch(PresentationActions.setOutlines({ outlines: outlinesData }));
        this.stopStreaming();
    }

    stopStreaming() {
        if (this.eventSource) {
            this.eventSource.close();
            this.eventSource = null;
        }
        this.streamState.update(s => ({
            ...s,
            isStreaming: false,
            isLoading: false,
            activeSlideIndex: null,
            highestActiveIndex: -1,
        }));
    }
}
