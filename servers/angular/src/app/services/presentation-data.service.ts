import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Store } from '@ngrx/store';
import * as PresentationActions from '../store/actions/presentation.actions';

@Injectable({
    providedIn: 'root',
})
export class PresentationDataService {
    private http = inject(HttpClient);
    private store = inject(Store);

    async fetchPresentation(id: string): Promise<any> {
        try {
            const data = await firstValueFrom(this.http.get<any>(`/api/v1/ppt/presentation/${id}`));
            this.store.dispatch(PresentationActions.setPresentationData({ data }));
            return data;
        } catch (error) {
            console.error('Failed to fetch presentation:', error);
            throw error;
        }
    }

    async deleteSlide(presentationId: string, slideIndex: number): Promise<void> {
        // Port of the delete logic
        this.store.dispatch(PresentationActions.deletePresentationSlide({ index: slideIndex }));
        // Note: Backend deletion should be called if needed, but the React app seems to do it via store + autosave or explicit call.
        // In React SlideContent.tsx: it just dispatches deletePresentationSlide(slide.index).
    }
}
