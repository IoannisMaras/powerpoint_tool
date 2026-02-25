import { Injectable, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { jsonrepair } from 'jsonrepair';
import * as PresentationActions from '../store/actions/presentation.actions';

@Injectable({
    providedIn: 'root',
})
export class PresentationStreamingService {
    private eventSource: EventSource | null = null;
    private accumulatedChunks = '';
    private previousSlidesLength = 0;

    constructor(private store: Store) { }

    startStreaming(presentationId: string, onComplete: () => void, onError: (err: any) => void) {
        if (this.eventSource) {
            this.stopStreaming();
        }

        this.accumulatedChunks = '';
        this.previousSlidesLength = 0;
        this.store.dispatch(PresentationActions.setStreaming({ isStreaming: true }));
        this.store.dispatch(PresentationActions.clearPresentationData());

        this.eventSource = new EventSource(`/api/v1/ppt/presentation/stream/${presentationId}`);

        this.eventSource.addEventListener('response', (event: any) => {
            const data = JSON.parse(event.data);

            switch (data.type) {
                case 'chunk':
                    this.handleChunk(data.chunk);
                    break;
                case 'complete':
                    this.handleComplete(data.presentation);
                    onComplete();
                    break;
                case 'closing':
                    this.handleComplete(data.presentation);
                    onComplete();
                    break;
                case 'error':
                    console.error('SSE Error:', data.detail);
                    this.stopStreaming();
                    onError(data.detail);
                    break;
            }
        });

        this.eventSource.onerror = (error) => {
            console.error('SSE EventSource failed:', error);
            this.stopStreaming();
            onError(error);
        };
    }

    private handleChunk(chunk: string) {
        this.accumulatedChunks += chunk;
        try {
            const repairedJson = jsonrepair(this.accumulatedChunks);
            const partialData = JSON.parse(repairedJson);

            if (partialData.slides) {
                if (
                    partialData.slides.length !== this.previousSlidesLength &&
                    partialData.slides.length > 0
                ) {
                    this.store.dispatch(PresentationActions.setPresentationData({ data: partialData }));
                    this.previousSlidesLength = partialData.slides.length;
                }
            }
        } catch {
            // Waiting for more chunks
        }
    }

    private handleComplete(presentation: any) {
        this.store.dispatch(PresentationActions.setPresentationData({ data: presentation }));
        this.stopStreaming();
    }

    stopStreaming() {
        if (this.eventSource) {
            this.eventSource.close();
            this.eventSource = null;
        }
        this.store.dispatch(PresentationActions.setStreaming({ isStreaming: false }));
    }
}
