import { createReducer, on } from '@ngrx/store';
import { PresentationGenerationState } from '../../models/presentation.model';
import * as PresentationActions from '../actions/presentation.actions';

export const initialPresentationState: PresentationGenerationState = {
    presentation_id: null,
    outlines: [],
    isSlidesRendered: false,
    isLayoutLoading: false,
    isLoading: false,
    isStreaming: null,
    error: null,
    presentationData: null,
};

export const presentationGenerationReducer = createReducer(
    initialPresentationState,

    on(PresentationActions.setStreaming, (state, { isStreaming }) => ({
        ...state,
        isStreaming,
    })),

    on(PresentationActions.setLoading, (state, { isLoading }) => ({
        ...state,
        isLoading,
    })),

    on(PresentationActions.setLayoutLoading, (state, { isLayoutLoading }) => ({
        ...state,
        isLayoutLoading,
    })),

    on(PresentationActions.setPresentationId, (state, { id }) => ({
        ...state,
        presentation_id: id,
        error: null,
    })),

    on(PresentationActions.setSlidesRendered, (state, { isSlidesRendered }) => ({
        ...state,
        isSlidesRendered,
    })),

    on(PresentationActions.setError, (state, { error }) => ({
        ...state,
        error,
        isLoading: false,
    })),

    on(PresentationActions.clearPresentationData, (state) => ({
        ...state,
        presentationData: null,
    })),

    on(PresentationActions.clearOutlines, (state) => ({
        ...state,
        outlines: [],
    })),

    on(PresentationActions.setOutlines, (state, { outlines }) => ({
        ...state,
        outlines,
    })),

    on(PresentationActions.setPresentationData, (state, { data }) => ({
        ...state,
        presentationData: data,
    })),

    on(PresentationActions.deleteSlideOutline, (state, { index }) => ({
        ...state,
        outlines: state.outlines.filter((_, idx) => idx !== index),
    })),

    on(PresentationActions.addSlide, (state, { slide, index }) => {
        if (!state.presentationData?.slides) return state;
        const slides = [...state.presentationData.slides];
        slides.splice(index, 0, slide);
        return {
            ...state,
            presentationData: {
                ...state.presentationData,
                slides: slides.map((s, idx) => ({ ...s, index: idx })),
            },
        };
    }),

    on(PresentationActions.deletePresentationSlide, (state, { index }) => {
        if (!state.presentationData) return state;
        const slides = [...state.presentationData.slides];
        slides.splice(index, 1);
        return {
            ...state,
            presentationData: {
                ...state.presentationData,
                slides: slides.map((s, idx) => ({ ...s, index: idx })),
            },
        };
    }),

    on(PresentationActions.updateSlide, (state, { index, slide }) => {
        if (!state.presentationData?.slides?.[index]) return state;
        const slides = [...state.presentationData.slides];
        slides[index] = slide;
        return {
            ...state,
            presentationData: {
                ...state.presentationData,
                slides,
            },
        };
    }),

    on(PresentationActions.addNewSlide, (state, { slideData, index }) => {
        if (!state.presentationData?.slides) return state;
        const slides = [...state.presentationData.slides];
        slides.splice(index + 1, 0, slideData);
        return {
            ...state,
            presentationData: {
                ...state.presentationData,
                slides: slides.map((s, idx) => ({ ...s, index: idx })),
            },
        };
    }),

    on(PresentationActions.updateSlideContent, (state, { slideIndex, dataPath, content }) => {
        if (!state.presentationData) return state;
        const slides = [...state.presentationData.slides];
        const slide = { ...slides[slideIndex] };
        slide.content = updateNestedValue(slide.content, dataPath, content);
        slides[slideIndex] = slide;

        return {
            ...state,
            presentationData: {
                ...state.presentationData,
                slides
            }
        };
    }),

    on(PresentationActions.updateSlideImage, (state, { slideIndex, dataPath, imageUrl, prompt }) => {
        if (!state.presentationData) return state;
        const slides = [...state.presentationData.slides];
        const slide = { ...slides[slideIndex] };

        // Update both URL and prompt if provided
        let content = updateNestedValue(slide.content, `${dataPath}.__image_url__`, imageUrl);
        if (prompt) {
            content = updateNestedValue(content, `${dataPath}.__image_prompt__`, prompt);
        }

        slide.content = content;
        slides[slideIndex] = slide;

        return {
            ...state,
            presentationData: {
                ...state.presentationData,
                slides
            }
        };
    }),

    on(PresentationActions.updateSlideIcon, (state, { slideIndex, dataPath, iconUrl, query }) => {
        if (!state.presentationData) return state;
        const slides = [...state.presentationData.slides];
        const slide = { ...slides[slideIndex] };

        let content = updateNestedValue(slide.content, `${dataPath}.__icon_url__`, iconUrl);
        if (query) {
            content = updateNestedValue(content, `${dataPath}.__icon_query__`, query);
        }

        slide.content = content;
        slides[slideIndex] = slide;

        return {
            ...state,
            presentationData: {
                ...state.presentationData,
                slides
            }
        };
    }),

    on(PresentationActions.updateImageProperties, (state, { slideIndex, itemIndex, properties }) => {
        if (!state.presentationData) return state;
        const slides = [...state.presentationData.slides];
        const slide = { ...slides[slideIndex] };

        const currentProperties = { ...(slide.properties || {}) };
        currentProperties[itemIndex] = properties;
        slide.properties = currentProperties;

        slides[slideIndex] = slide;

        return {
            ...state,
            presentationData: {
                ...state.presentationData,
                slides
            }
        };
    })
);

// Helper function to update nested object values by path strings like "a.b[0].c"
function updateNestedValue(obj: any, path: string, value: any): any {
    if (!path) return value;

    // Convert array access [0] to .0
    const normalizedPath = path.replace(/\[(\d+)\]/g, '.$1');
    const segments = normalizedPath.split('.');

    const update = (current: any, index: number): any => {
        if (index === segments.length) return value;

        const segment = segments[index];
        const isNumeric = /^\d+$/.test(segment);
        const nextTarget = current ? (isNumeric ? current[parseInt(segment)] : current[segment]) : undefined;

        let newValue;
        if (Array.isArray(current)) {
            newValue = [...current];
            const idx = parseInt(segment);
            newValue[idx] = update(nextTarget, index + 1);
        } else {
            newValue = { ...current };
            newValue[segment] = update(nextTarget, index + 1);
        }

        return newValue;
    };

    return update(obj, 0);
}
