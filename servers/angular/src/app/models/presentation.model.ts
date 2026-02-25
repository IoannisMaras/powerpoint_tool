export interface PresentationData {
    id: string;
    language: string;
    layout: {
        name: string;
        ordered: boolean;
        slides: any[];
    };
    n_slides: number;
    title: string;
    slides: any;
}

export interface PresentationGenerationState {
    presentation_id: string | null;
    isLoading: boolean;
    isStreaming: boolean | null;
    outlines: { content: string }[];
    error: string | null;
    presentationData: PresentationData | null;
    isSlidesRendered: boolean;
    isLayoutLoading: boolean;
}

export interface PptGenUploadState {
    config: import('./upload.model').PresentationConfig | null;
    files: any;
}

export interface UserConfigState {
    can_change_keys: boolean;
    llm_config: LLMConfig;
}

export interface LLMConfig {
    LLM?: string;
    OPENAI_API_KEY?: string;
    GEMINI_API_KEY?: string;
    OLLAMA_MODEL?: string;
    CUSTOM_LLM_URL?: string;
    CUSTOM_LLM_API_KEY?: string;
    CUSTOM_MODEL?: string;
    [key: string]: any;
}

export interface AppState {
    presentationGeneration: PresentationGenerationState;
    pptGenUpload: PptGenUploadState;
    userConfig: UserConfigState;
}
