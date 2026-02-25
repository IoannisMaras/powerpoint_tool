import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface ImageSearch {
    presentation_id: string;
    query: string;
    page: number;
    limit: number;
}

export interface ImageGenerate {
    prompt: string;
}

export interface IconSearch {
    query: string;
    limit: number;
}

export interface PreviousGeneratedImagesResponse {
    extras: {
        prompt: string;
        theme_prompt: string | null;
    };
    created_at: string;
    id: string;
    path: string;
}

@Injectable({
    providedIn: 'root',
})
export class PresentationGenerationApi {
    private readonly jsonHeaders = new HttpHeaders({
        'Content-Type': 'application/json',
        Accept: 'application/json',
    });

    constructor(private http: HttpClient) { }

    async uploadDoc(documents: File[]): Promise<any> {
        const formData = new FormData();
        documents.forEach((doc) => formData.append('files', doc));

        const response = await firstValueFrom(
            this.http.post<any>('/api/v1/ppt/files/upload', formData)
        );
        return response;
    }

    async decomposeDocuments(documentKeys: string[]): Promise<any> {
        const response = await firstValueFrom(
            this.http.post<any>(
                '/api/v1/ppt/files/decompose',
                { file_paths: documentKeys },
                { headers: this.jsonHeaders }
            )
        );
        return response;
    }

    async createPresentation(params: {
        content: string;
        n_slides: number | null;
        file_paths?: string[];
        language: string | null;
        tone?: string | null;
        verbosity?: string | null;
        instructions?: string | null;
        include_table_of_contents?: boolean;
        include_title_slide?: boolean;
        web_search?: boolean;
    }): Promise<any> {
        const response = await firstValueFrom(
            this.http.post<any>('/api/v1/ppt/presentation/create', params, {
                headers: this.jsonHeaders,
            })
        );
        return response;
    }

    async editSlide(slideId: string, prompt: string): Promise<any> {
        const response = await firstValueFrom(
            this.http.post<any>(
                '/api/v1/ppt/slide/edit',
                { id: slideId, prompt },
                { headers: this.jsonHeaders }
            )
        );
        return response;
    }

    async updatePresentationContent(body: any): Promise<any> {
        const response = await firstValueFrom(
            this.http.patch<any>('/api/v1/ppt/presentation/update', body, {
                headers: this.jsonHeaders,
            })
        );
        return response;
    }

    async presentationPrepare(presentationData: any): Promise<any> {
        const response = await firstValueFrom(
            this.http.post<any>('/api/v1/ppt/presentation/prepare', presentationData, {
                headers: this.jsonHeaders,
            })
        );
        return response;
    }

    async generateImage(imageGenerate: ImageGenerate): Promise<any> {
        const response = await firstValueFrom(
            this.http.get<any>(
                `/api/v1/ppt/images/generate?prompt=${imageGenerate.prompt}`
            )
        );
        return response;
    }

    async getPreviousGeneratedImages(): Promise<PreviousGeneratedImagesResponse[]> {
        const response = await firstValueFrom(
            this.http.get<PreviousGeneratedImagesResponse[]>('/api/v1/ppt/images/generated')
        );
        return response;
    }

    async searchIcons(iconSearch: IconSearch): Promise<any> {
        const response = await firstValueFrom(
            this.http.get<any>(
                `/api/v1/ppt/icons/search?query=${iconSearch.query}&limit=${iconSearch.limit}`
            )
        );
        return response;
    }

    async exportAsPPTX(presentationData: any): Promise<any> {
        const response = await firstValueFrom(
            this.http.post<any>('/api/v1/ppt/presentation/export/pptx', presentationData, {
                headers: this.jsonHeaders,
            })
        );
        return response;
    }

    async exportPresentation(id: string, format: 'pptx' | 'pdf'): Promise<{ path: string; presentation_id: string; edit_path: string }> {
        const response = await firstValueFrom(
            this.http.post<any>('/api/v1/ppt/presentation/export', { id, export_as: format }, {
                headers: this.jsonHeaders,
            })
        );
        return response;
    }
}
