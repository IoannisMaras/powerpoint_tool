import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface PresentationResponse {
    id: string;
    title: string;
    created_at: string;
    updated_at: string;
    data: any | null;
    file: string;
    n_slides: number;
    prompt: string;
    summary: string | null;
    theme: string;
    titles: string[];
    user_id: string;
    vector_store: any;
    thumbnail: string;
    slides: any[];
}

@Injectable({
    providedIn: 'root',
})
export class DashboardApiService {
    private readonly jsonHeaders = new HttpHeaders({
        'Content-Type': 'application/json',
        Accept: 'application/json',
    });

    constructor(private http: HttpClient) { }

    async getPresentations(): Promise<PresentationResponse[]> {
        try {
            const response = await firstValueFrom(
                this.http.get<PresentationResponse[]>('/api/v1/ppt/presentation/all')
            );
            return response;
        } catch (error: any) {
            if (error?.status === 404) {
                return [];
            }
            throw error;
        }
    }

    async getPresentation(id: string): Promise<any> {
        const response = await firstValueFrom(
            this.http.get<any>(`/api/v1/ppt/presentation/${id}`)
        );
        return response;
    }

    async deletePresentation(presentationId: string): Promise<{ success: boolean; message?: string }> {
        try {
            await firstValueFrom(
                this.http.delete(`/api/v1/ppt/presentation/${presentationId}`, {
                    headers: this.jsonHeaders,
                })
            );
            return { success: true };
        } catch (error: any) {
            return {
                success: false,
                message: error?.message || 'Failed to delete presentation',
            };
        }
    }
}
